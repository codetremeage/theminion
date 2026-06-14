from fastapi import APIRouter
from app.models.schemas import ExecuteRequest, ExecuteResponse
from app.utils.qwen import call_qwen, build_context
from app.utils.prompts import EXECUTOR_PROMPT

router = APIRouter()

@router.post("/execute", response_model=ExecuteResponse)
async def execute(request: ExecuteRequest):
    """
    Execute work unit and generate deliverable.
    Calls Qwen API for content generation.
    """
    # Build context with minion info
    context = await build_context(
        request.company_id,
        minion_id=request.assigned_minion_id
    )
    
    # Build prompt (in real system, get minion name, position, company name from DB)
    prompt = EXECUTOR_PROMPT.format(
        MINION_NAME="AI Minion",
        CAPABILITY="General",
        POSITION="Team Member",
        COMPANY_NAME="THE MINION Company",
        TASK_TITLE=request.title,
        TASK_DESCRIPTION=request.description
    )
    
    # Call Qwen
    content = await call_qwen(prompt, temperature=0.7, max_tokens=2000)
    
    return {
        "work_unit_id": request.work_unit_id,
        "deliverable_id": f"deliv-{request.work_unit_id}",
        "content": content,
        "confidence_score": 0.85
    }
