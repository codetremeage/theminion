# Qwen API utilities
import os
import json
import logging
import asyncio
from typing import Optional
import httpx
from dotenv import load_dotenv

# ---------------------------------------------------------------------------
# Configuration & Logging
# ---------------------------------------------------------------------------
load_dotenv()
QWEN_API_KEY = os.getenv("QWEN_API_KEY")
QWEN_MODEL = os.getenv("QWEN_MODEL", "qwen-plus")
QWEN_ENDPOINT = "https://dashscope-intl.aliyuncs.com/compatible-mode/v1"

logger = logging.getLogger("brain.qwen")
if not logger.handlers:
    handler = logging.StreamHandler()
    formatter = logging.Formatter("%(asctime)s %(levelname)s %(name)s - %(message)s")
    handler.setFormatter(formatter)
    logger.addHandler(handler)
    logger.setLevel(logging.INFO)

# ---------------------------------------------------------------------------
# Core Qwen call with retry & strict error handling
# ---------------------------------------------------------------------------
async def call_qwen(prompt: str, temperature: float = 0.7, max_tokens: int = 2000, retries: int = 3) -> str:
    """Call the Qwen Cloud API.

    - Raises ``RuntimeError`` if the API key is missing.
    - Retries on transient network errors with exponential back‑off.
    - Logs latency, attempts and failures.
    """
    if not QWEN_API_KEY:
        logger.error("QWEN_API_KEY not set – cannot call Qwen Cloud API")
        raise RuntimeError("QWEN_API_KEY not configured")

    attempt = 0
    backoff = 1
    while attempt < retries:
        attempt += 1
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
                        "input": {"messages": [{"role": "user", "content": prompt}]},
                        "parameters": {"temperature": temperature, "max_tokens": max_tokens},
                    },
                    timeout=30.0,
                )
                response.raise_for_status()
                result = response.json()
                logger.info(
                    "Qwen call succeeded (attempt %d, latency %.2fs)",
                    attempt,
                    response.elapsed.total_seconds(),
                )
                return result.get("output", {}).get("text", "")
        except Exception as exc:
            logger.warning("Qwen call failed on attempt %d: %s", attempt, exc)
            if attempt >= retries:
                logger.error("All Qwen retries exhausted – raising error")
                raise RuntimeError(f"Qwen API call failed after {retries} attempts") from exc
            await asyncio.sleep(backoff)
            backoff *= 2

# ---------------------------------------------------------------------------
# Context builder (unchanged)
# ---------------------------------------------------------------------------
async def build_context(
    company_id: str,
    company_name: str = "Default Company",
    minion_id: Optional[str] = None,
    minion_name: Optional[str] = None,
    task_id: Optional[str] = None,
    additional_data: Optional[dict] = None,
) -> dict:
    """Assemble a context dictionary for AI operations.

    In a production system this would pull data from the database, Redis cache
    and memory store. For now we simply merge the supplied values.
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
