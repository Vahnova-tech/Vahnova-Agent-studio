from fastapi import APIRouter
from pydantic import BaseModel

from app.planner.service import generate_plan

router = APIRouter()


class PlanRequest(BaseModel):
    prompt: str


class PlanResponse(BaseModel):
    name: str
    description: str
    trigger: str
    schedule: str
    actions: list[str]
    notifications: list[str]


@router.post("/generate", response_model=PlanResponse)
async def generate_agent_plan(req: PlanRequest) -> dict:
    return await generate_plan(req.prompt)
