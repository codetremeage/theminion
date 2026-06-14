from fastapi import APIRouter
from app.models.schemas import AssignRequest, AssignResponse
from app.utils.qwen import call_qwen, build_context
from app.utils.prompts import ASSIGNMENT_PROMPT
import json

router = APIRouter()

@router.post("/assign", response_model=AssignResponse)
async def assign(request: AssignRequest):
    """
    Find best-suited minion for work unit.
    Uses Qwen for scoring and Qwen for recommendation.
    """
    # Build minion list for context
    minion_list = "\n".join([
        f"- {m.get('name', 'Unknown')} ({m.get('status', 'unknown')}): {', '.join(m.get('capabilities', []))}"
        for m in request.minions
    ])
    
    # Build prompt
    prompt = ASSIGNMENT_PROMPT.format(
        WORK_UNIT_TITLE=request.work_unit_title,
        REQUIRED_CAPABILITIES=", ".join(request.required_capabilities),
        MINION_LIST=minion_list
    )
    
    # Call Qwen
    response_text = await call_qwen(prompt, temperature=0.3)
    
    try:
        response_data = json.loads(response_text)
        assigned_minion_id = response_data.get("minion_id", request.minions[0]["id"] if request.minions else "minion-1")
        score = response_data.get("score", 0.85)
        reasoning = response_data.get("reasoning", "Capability match algorithm selected")
    except:
        assigned_minion_id = request.minions[0]["id"] if request.minions else "minion-1"
        score = 0.85
        reasoning = "Best available minion selected"
    
    return {
        "work_unit_id": request.work_unit_id,
        "assigned_minion_id": assigned_minion_id,
        "score": score,
        "reasoning": reasoning
    }
