from fastapi import APIRouter, HTTPException
from app.models.schemas import OperationsRequest, OperationsResponse
from app.utils.qwen import qwen_client, build_context
from app.utils.prompts import OPERATIONS_PROMPT

router = APIRouter(prefix="/brain", tags=["operations"])

@router.post("/operations", response_model=OperationsResponse)
async def get_operations(request: OperationsRequest):
    """
    Get proactive operational suggestions and insights from the Brain.
    This endpoint uses Qwen to analyze the company state and provide
    actionable recommendations.
    """
    try:
        # Build context for the AI
        context = build_context(
            company_id=request.company_id,
            minion_id=request.minion_id,
            additional_context=request.context
        )
        
        # Call Qwen with the operations prompt
        response = await qwen_client.chat(
            system_prompt=OPERATIONS_PROMPT,
            user_prompt=f"Company context: {context}\n\nProvide proactive operational suggestions and insights."
        )
        
        # Parse the response (assuming JSON format from Qwen)
        import json
        try:
            parsed = json.loads(response)
            suggestions = parsed.get("suggestions", [])
            insights = parsed.get("insights", [])
        except json.JSONDecodeError:
            # Fallback if response isn't valid JSON
            suggestions = [{"title": "AI Response", "description": response, "priority": "medium"}]
            insights = []
        
        return OperationsResponse(suggestions=suggestions, insights=insights)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get operations: {str(e)}")