from pydantic import BaseModel
from typing import List, Optional

class PlanRequest(BaseModel):
    goal_id: str
    goal_title: str
    goal_description: str
    company_id: str
    context: Optional[str] = None

class PlanResponse(BaseModel):
    goal_id: str
    objectives: List[dict]
    work_units: List[dict]

class AssignRequest(BaseModel):
    work_unit_id: str
    work_unit_title: str
    required_capabilities: List[str]
    company_id: str
    minions: List[dict]

class AssignResponse(BaseModel):
    work_unit_id: str
    assigned_minion_id: str
    score: float
    reasoning: str

class ExecuteRequest(BaseModel):
    work_unit_id: str
    title: str
    description: str
    assigned_minion_id: str
    company_id: str

class ExecuteResponse(BaseModel):
    work_unit_id: str
    deliverable_id: str
    content: str
    confidence_score: float

class LearnRequest(BaseModel):
    work_unit_id: str
    minion_id: str
    task_title: str
    review_feedback: str
    review_score: float

class LearnResponse(BaseModel):
    minion_id: str
    memory_created: bool
    reputation_change: float

class OperationsRequest(BaseModel):
    company_id: str
    context: Optional[str] = None
    minion_id: Optional[str] = None

class OperationsResponse(BaseModel):
    suggestions: List[dict]
    insights: List[dict]
