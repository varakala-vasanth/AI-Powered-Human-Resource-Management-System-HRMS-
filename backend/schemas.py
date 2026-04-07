from pydantic import BaseModel
from typing import Optional, List
from datetime import date

class EmployeeBase(BaseModel):
    name: str
    designation: str
    department: str
    joining_date: date
    manager_id: Optional[int] = None
    contact: str

class EmployeeCreate(EmployeeBase):
    pass

class Employee(EmployeeBase):
    id: int
    bio: Optional[str] = None
    is_active: bool

    class Config:
        from_attributes = True

class JobPostingBase(BaseModel):
    title: str
    description: str
    required_skills: str
    experience_level: str

class JobPostingCreate(JobPostingBase):
    pass

class JobPosting(JobPostingBase):
    id: int
    is_active: bool

    class Config:
        from_attributes = True

class CandidateBase(BaseModel):
    name: str
    job_id: int
    resume_text: str

class CandidateCreate(CandidateBase):
    pass

class Candidate(CandidateBase):
    id: int
    stage: str
    ai_match_score: Optional[float] = None
    ai_strengths: Optional[str] = None
    ai_gaps: Optional[str] = None
    ai_questions: Optional[str] = None

    class Config:
        from_attributes = True

class LeaveRequestBase(BaseModel):
    employee_id: int
    leave_type: str
    start_date: date
    end_date: date
    reason: str

class LeaveRequestCreate(LeaveRequestBase):
    pass

class LeaveRequest(LeaveRequestBase):
    id: int
    status: str
    manager_comment: Optional[str] = None

    class Config:
        from_attributes = True

class AttendanceBase(BaseModel):
    employee_id: int
    date: date
    status: str
    is_half_day: bool = False

class AttendanceCreate(AttendanceBase):
    pass

class Attendance(AttendanceBase):
    id: int

    class Config:
        from_attributes = True

class ReviewCycleBase(BaseModel):
    name: str
    period: str

class ReviewCycleCreate(ReviewCycleBase):
    pass

class ReviewCycle(ReviewCycleBase):
    id: int

    class Config:
        from_attributes = True

class ReviewBase(BaseModel):
    cycle_id: int
    employee_id: int
    self_achievements: Optional[str] = None
    self_challenges: Optional[str] = None
    self_goals: Optional[str] = None
    manager_quality: Optional[int] = None
    manager_delivery: Optional[int] = None
    manager_communication: Optional[int] = None
    manager_initiative: Optional[int] = None
    manager_teamwork: Optional[int] = None

class ReviewCreate(ReviewBase):
    pass

class Review(ReviewBase):
    id: int
    ai_summary: Optional[str] = None
    ai_development_actions: Optional[str] = None

    class Config:
        from_attributes = True

class OnboardingTaskBase(BaseModel):
    employee_id: int
    task: str
    due_date: Optional[date] = None

class OnboardingTaskCreate(OnboardingTaskBase):
    pass

class OnboardingTask(OnboardingTaskBase):
    id: int
    is_completed: bool

    class Config:
        from_attributes = True
        
class CompanyDocumentBase(BaseModel):
    title: str
    content: str
    
class CompanyDocumentCreate(CompanyDocumentBase):
    pass

class CompanyDocument(CompanyDocumentBase):
    id: int
    class Config:
        from_attributes = True
