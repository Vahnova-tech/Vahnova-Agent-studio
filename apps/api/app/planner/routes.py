from fastapi import APIRouter
from pydantic import BaseModel

from app.planner.service import generate_plan

router = APIRouter()


class PlanRequest(BaseModel):
    prompt: str


@router.post("/generate")
async def generate_agent_plan(req: PlanRequest) -> dict:
    return await generate_plan(req.prompt)
