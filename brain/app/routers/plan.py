from fastapi import APIRouter
from app.models.schemas import PlanRequest, PlanResponse
from app.utils.qwen import call_qwen, build_context
from app.utils.prompts import PLANNER_PROMPT
import json

router = APIRouter()

@router.post("/plan", response_model=PlanResponse)
async def plan(request: PlanRequest):
    """
    Transform goal into objectives and work units.
    Calls Qwen API for AI planning.
    """
    # Build context
    context = await build_context(
        request.company_id,
        additional_data={"goal": request.goal_title}
    )
    
    # Build prompt
    prompt = PLANNER_PROMPT.format(
        COMPANY_NAME="Company",
        COMPANY_CONTEXT=request.context or "Standard company structure",
        GOAL_TITLE=request.goal_title,
        GOAL_DESCRIPTION=request.goal_description
    )
    
    # Call Qwen
    response_text = await call_qwen(prompt)
    
    try:
        response_data = json.loads(response_text)
        objectives = response_data.get("objectives", [])
        work_units = response_data.get("work_units", [])
    except:
        objectives = [{"id": "obj-1", "title": "Main Objective", "description": request.goal_description}]
        work_units = [{"id": "wu-1", "title": "Main Task", "objective_id": "obj-1"}]
    
    return {
        "goal_id": request.goal_id,
        "objectives": objectives,
        "work_units": work_units
    }
