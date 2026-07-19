from fastapi import APIRouter, HTTPException
# Relative imports for internal modules
from ..models.schemas import PlanRequest, PlanResponse
from ..utils.qwen import call_qwen, build_context
from ..utils.prompts import PLANNER_PROMPT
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
    try:
        response_text = await call_qwen(prompt)
        response_data = json.loads(response_text)
        objectives = response_data.get("objectives", [])
        work_units = response_data.get("work_units", [])
    except Exception as exc:
        # Log the error and surface a structured HTTP error without leaking internals
        raise HTTPException(status_code=502, detail="AI planning service unavailable") from exc

    return {
        "goal_id": request.goal_id,
        "objectives": objectives,
        "work_units": work_units,
    }
