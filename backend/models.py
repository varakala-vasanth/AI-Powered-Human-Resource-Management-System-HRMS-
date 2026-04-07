from sqlalchemy import Column, Integer, String, Boolean, Date, ForeignKey, Float, Text
from sqlalchemy.orm import relationship
from .database import Base

class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    designation = Column(String)
    department = Column(String)
    joining_date = Column(Date)
    manager_id = Column(Integer, ForeignKey("employees.id"), nullable=True)
    contact = Column(String)
    bio = Column(Text, nullable=True) # AI generated
    is_active = Column(Boolean, default=True)

class JobPosting(Base):
    __tablename__ = "job_postings"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(Text)
    required_skills = Column(String)
    experience_level = Column(String)
    is_active = Column(Boolean, default=True)

class Candidate(Base):
    __tablename__ = "candidates"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    job_id = Column(Integer, ForeignKey("job_postings.id"))
    resume_text = Column(Text)
    stage = Column(String, default="Applied") # Applied, Screening, Interview, Offer, Hired, Rejected
    ai_match_score = Column(Float, nullable=True)
    ai_strengths = Column(Text, nullable=True) # Stored as JSON string or comma separated
    ai_gaps = Column(Text, nullable=True)
    ai_questions = Column(Text, nullable=True) 

class LeaveRequest(Base):
    __tablename__ = "leave_requests"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"))
    leave_type = Column(String) # sick, casual, earned, WFH
    start_date = Column(Date)
    end_date = Column(Date)
    reason = Column(Text)
    status = Column(String, default="Pending") # Pending, Approved, Rejected
    manager_comment = Column(Text, nullable=True)

class Attendance(Base):
    __tablename__ = "attendance"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"))
    date = Column(Date)
    status = Column(String) # Present, WFH, Absent
    is_half_day = Column(Boolean, default=False)

class ReviewCycle(Base):
    __tablename__ = "review_cycles"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    period = Column(String)

class Review(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True, index=True)
    cycle_id = Column(Integer, ForeignKey("review_cycles.id"))
    employee_id = Column(Integer, ForeignKey("employees.id"))
    
    self_achievements = Column(Text, nullable=True)
    self_challenges = Column(Text, nullable=True)
    self_goals = Column(Text, nullable=True)
    
    manager_quality = Column(Integer, nullable=True)
    manager_delivery = Column(Integer, nullable=True)
    manager_communication = Column(Integer, nullable=True)
    manager_initiative = Column(Integer, nullable=True)
    manager_teamwork = Column(Integer, nullable=True)
    
    ai_summary = Column(Text, nullable=True)
    ai_development_actions = Column(Text, nullable=True)

class OnboardingTask(Base):
    __tablename__ = "onboarding_tasks"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"))
    task = Column(String)
    due_date = Column(Date, nullable=True)
    is_completed = Column(Boolean, default=False)

class CompanyDocument(Base):
    __tablename__ = "company_documents"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    content = Column(Text)
