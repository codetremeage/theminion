from fastapi import APIRouter, HTTPException
# Relative imports for internal modules
from ..models.schemas import LearnRequest, LearnResponse
from ..utils.qwen import call_qwen, build_context
from ..utils.prompts import MEMORY_PROMPT

router = APIRouter()

@router.post("/learn", response_model=LearnResponse)
async def learn(request: LearnRequest):
    """
    Update minion memory and reputation after task completion.
    """
    # Build context
    context = await build_context(
        request.minion_id,
        additional_data={
            "task": request.task_title,
            "score": request.review_score
        }
    )
    
    # Build prompt for memory extraction
    prompt = MEMORY_PROMPT.format(
        TASK_TITLE=request.task_title,
        REVIEW_FEEDBACK=request.review_feedback,
        REVIEW_SCORE=request.review_score
    )
    
    # Call Qwen to extract learnings
    try:
        memory_content = await call_qwen(prompt, temperature=0.5)
    except Exception as exc:
        raise HTTPException(status_code=502, detail="AI learning service unavailable") from exc

    # Calculate reputation change based on score
    reputation_change = (request.review_score - 0.5) * 0.1  # Range: -0.05 to 0.05

    return {
        "minion_id": request.minion_id,
        "memory_created": True,
        "reputation_change": reputation_change,
    }
