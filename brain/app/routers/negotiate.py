from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

class NegotiateRequest(BaseModel):
    minion_id: str
    required_capabilities: list
    available_capabilities: list
    context: Optional[str] = None

class NegotiateResponse(BaseModel):
    negotiation_id: str
    decision: str  # accept, reject, escalate
    reasoning: str

@router.post("/negotiate", response_model=NegotiateResponse)
async def negotiate(request: NegotiateRequest):
    """
    Handle agent negotiation for capability mismatches.
    Determines if a minion should accept work outside their expertise.
    """
    try:
        # Calculate capability match
        required_set = set(request.required_capabilities)
        available_set = set(request.available_capabilities)
        match_score = (
            len(required_set & available_set) / len(required_set)
            if required_set
            else 1.0
        )

        # Decision logic
        if match_score >= 0.8:
            decision = "accept"
            reasoning = "Strong capability alignment"
        elif match_score >= 0.5:
            decision = "accept"  # Can learn
            reasoning = "Reasonable capability match - can learn"
        else:
            decision = "escalate"
            reasoning = "Insufficient capability match - escalating"
    except Exception as exc:
        raise HTTPException(status_code=500, detail="Negotiation calculation error") from exc

    return {
        "negotiation_id": f"neg-{request.minion_id}",
        "decision": decision,
        "reasoning": reasoning,
    }
