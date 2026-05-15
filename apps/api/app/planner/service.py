import json

from fastapi import HTTPException
from openai import AsyncOpenAI

from app.core.config import settings

client = AsyncOpenAI(api_key=settings.openai_api_key)

SYSTEM_PROMPT = """
You are an AI workflow planner.

Convert user requests into structured JSON workflows.

Return only valid JSON with exactly these keys:
- name: string
- description: string
- trigger: string
- schedule: string
- actions: string[]
- notifications: string[]

Keep action identifiers concise and machine-readable when possible.
"""


async def generate_plan(user_prompt: str) -> dict:
    if not user_prompt.strip():
        raise HTTPException(status_code=422, detail="Prompt is required.")

    if not settings.openai_api_key or settings.openai_api_key == "your_key_here":
        raise HTTPException(
            status_code=500,
            detail="OPENAI_API_KEY is not configured.",
        )

    response = await client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt},
        ],
        response_format={"type": "json_object"},
    )

    content = response.choices[0].message.content
    if not content:
        raise HTTPException(status_code=502, detail="Planner returned no content.")

    try:
        parsed = json.loads(content)
    except json.JSONDecodeError as exc:
        raise HTTPException(status_code=502, detail="Planner returned invalid JSON.") from exc

    return {
        "name": str(parsed.get("name") or "Untitled Agent"),
        "description": str(parsed.get("description") or user_prompt),
        "trigger": str(parsed.get("trigger") or "manual"),
        "schedule": str(parsed.get("schedule") or "Manual"),
        "actions": [str(action) for action in parsed.get("actions") or []],
        "notifications": [str(notification) for notification in parsed.get("notifications") or ["dashboard"]],
    }
