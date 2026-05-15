import json

from fastapi import HTTPException
from openai import AsyncOpenAI

from app.core.config import settings

client = AsyncOpenAI(api_key=settings.openai_api_key)

SYSTEM_PROMPT = """
You are an AI workflow planner.

Convert user requests into structured JSON workflows.

Return:
- name
- description
- trigger
- schedule
- actions
- notifications
"""


async def generate_plan(user_prompt: str) -> dict:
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

    return json.loads(content)
