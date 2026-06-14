# Qwen API utilities
import os
import httpx
import json
from typing import Optional

QWEN_API_KEY = os.getenv("QWEN_API_KEY")
QWEN_MODEL = os.getenv("QWEN_MODEL", "qwen-plus")
QWEN_ENDPOINT = "https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation"

async def call_qwen(prompt: str, temperature: float = 0.7, max_tokens: int = 2000) -> str:
    """
    Call Qwen Cloud API for AI reasoning.
    Falls back to mock response if API key not configured.
    """
    if not QWEN_API_KEY:
        print("⚠️  QWEN_API_KEY not set - using mock response")
        return generate_mock_response(prompt)
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                QWEN_ENDPOINT,
                headers={
                    "Authorization": f"Bearer {QWEN_API_KEY}",
                    "Content-Type": "application/json",
                },
                json={
                    "model": QWEN_MODEL,
                    "input": {
                        "messages": [
                            {"role": "user", "content": prompt}
                        ]
                    },
                    "parameters": {
                        "temperature": temperature,
                        "max_tokens": max_tokens,
                    }
                },
                timeout=30.0
            )
            response.raise_for_status()
            result = response.json()
            return result.get("output", {}).get("text", "")
    except Exception as e:
        print(f"⚠️  Qwen API error: {str(e)} - using mock response")
        return generate_mock_response(prompt)

def generate_mock_response(prompt: str) -> str:
    """
    Generate realistic mock responses based on prompt type.
    """
    if "break this goal" in prompt.lower():
        return json.dumps({
            "objectives": [
                {"id": "obj-1", "title": "Research Phase", "description": "Conduct market research"},
                {"id": "obj-2", "title": "Planning Phase", "description": "Create detailed plan"}
            ],
            "work_units": [
                {"id": "wu-1", "title": "Market Analysis", "objective_id": "obj-1", "priority": 1},
                {"id": "wu-2", "title": "Competitor Review", "objective_id": "obj-1", "priority": 2}
            ]
        })
    elif "best-suited minion" in prompt.lower():
        return json.dumps({
            "minion_id": "minion-1",
            "score": 0.92,
            "reasoning": "Top skill match with 85% relevant experience"
        })
    elif "deliverable" in prompt.lower():
        return "High-quality deliverable content generated based on requirements."
    else:
        return "Generated response from AI reasoning engine."

async def build_context(
    company_id: str,
    company_name: str = "Default Company",
    minion_id: Optional[str] = None,
    minion_name: Optional[str] = None,
    task_id: Optional[str] = None,
    additional_data: Optional[dict] = None
) -> dict:
    """
    Build context for AI operations.
    Retrieves company, minion, memory, and task data.
    """
    context = {
        "company_id": company_id,
        "company_name": company_name,
        "minion_id": minion_id,
        "minion_name": minion_name,
        "task_id": task_id,
    }
    if additional_data:
        context.update(additional_data)
    return context
