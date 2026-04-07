from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from . import models, schemas, ai_utils
from .database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="HRMS API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "HRMS API is running!"}

# --- MODULE 1: Employee Records ---
@app.post("/employees/", response_model=schemas.Employee)
def create_employee(employee: schemas.EmployeeCreate, db: Session = Depends(get_db)):
    db_employee = models.Employee(**employee.model_dump())
    
    # Generate AI Bio
    bio = ai_utils.generate_employee_bio(employee.name, employee.designation, employee.department)
    db_employee.bio = bio
    
    db.add(db_employee)
    db.commit()
    db.refresh(db_employee)
    return db_employee

@app.get("/employees/", response_model=List[schemas.Employee])
def read_employees(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(models.Employee).offset(skip).limit(limit).all()

# --- MODULE 2: ATS & Recruitment ---
@app.post("/jobs/", response_model=schemas.JobPosting)
def create_job(job: schemas.JobPostingCreate, db: Session = Depends(get_db)):
    db_job = models.JobPosting(**job.model_dump())
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job

@app.get("/jobs/", response_model=List[schemas.JobPosting])
def read_jobs(db: Session = Depends(get_db)):
    return db.query(models.JobPosting).all()

@app.post("/candidates/", response_model=schemas.Candidate)
def create_candidate(candidate: schemas.CandidateCreate, db: Session = Depends(get_db)):
    # AI resume scoring
    job = db.query(models.JobPosting).filter(models.JobPosting.id == candidate.job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
        
    ai_insights = ai_utils.score_resume_against_jd(candidate.resume_text, job.description)
    
    db_candidate = models.Candidate(
        **candidate.model_dump(),
        ai_match_score=ai_insights.get("match_score"),
        ai_strengths=ai_insights.get("strengths"),
        ai_gaps=ai_insights.get("gaps"),
        ai_questions=ai_insights.get("questions")
    )
    db.add(db_candidate)
    db.commit()
    db.refresh(db_candidate)
    return db_candidate

@app.get("/candidates/", response_model=List[schemas.Candidate])
def read_candidates(job_id: int = None, db: Session = Depends(get_db)):
    query = db.query(models.Candidate)
    if job_id:
        query = query.filter(models.Candidate.job_id == job_id)
    return query.all()

@app.put("/candidates/{candidate_id}/stage")
def update_candidate_stage(candidate_id: int, stage: str, db: Session = Depends(get_db)):
    candidate = db.query(models.Candidate).filter(models.Candidate.id == candidate_id).first()
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    candidate.stage = stage
    db.commit()
    return candidate

# --- MODULE 3: Leave Management ---
@app.post("/leaves/", response_model=schemas.LeaveRequest)
def create_leave(leave: schemas.LeaveRequestCreate, db: Session = Depends(get_db)):
    db_leave = models.LeaveRequest(**leave.model_dump())
    db.add(db_leave)
    db.commit()
    db.refresh(db_leave)
    return db_leave

@app.get("/leaves/", response_model=List[schemas.LeaveRequest])
def read_leaves(db: Session = Depends(get_db)):
    return db.query(models.LeaveRequest).all()

# --- MODULE 4: Performance Review ---
@app.post("/reviews/", response_model=schemas.Review)
def create_review(review: schemas.ReviewCreate, db: Session = Depends(get_db)):
    db_review = models.Review(**review.model_dump())
    
    # AI Summary
    manager_review = {
        "quality": review.manager_quality,
        "delivery": review.manager_delivery,
        "communication": review.manager_communication,
        "initiative": review.manager_initiative,
        "teamwork": review.manager_teamwork
    }
    insights = ai_utils.summarize_performance_review(
        f"Achievements: {review.self_achievements}. Goals: {review.self_goals}", 
        manager_review
    )
    
    db_review.ai_summary = insights.get('summary')
    db_review.ai_development_actions = insights.get('development_actions')
    
    db.add(db_review)
    db.commit()
    db.refresh(db_review)
    return db_review

@app.get("/reviews/", response_model=List[schemas.Review])
def read_reviews(db: Session = Depends(get_db)):
    return db.query(models.Review).all()

# --- MODULE 5: Onboarding ---
@app.post("/chat")
def chat_bot_endpoint(question: str, db: Session = Depends(get_db)):
    docs = db.query(models.CompanyDocument).all()
    policy_texts = "\\n".join([d.content for d in docs])
    answer = ai_utils.answer_onboarding_question(question, policy_texts)
    return {"answer": answer}

@app.get("/tasks/", response_model=List[schemas.OnboardingTask])
def read_tasks(employee_id: int, db: Session = Depends(get_db)):
    return db.query(models.OnboardingTask).filter(models.OnboardingTask.employee_id == employee_id).all()

# --- MODULE 6: Analytics ---
@app.get("/analytics/")
def get_analytics(db: Session = Depends(get_db)):
    total_employees = db.query(models.Employee).count()
    total_jobs = db.query(models.JobPosting).count()
    return {
        "total_employees": total_employees,
        "total_jobs": total_jobs
    }
