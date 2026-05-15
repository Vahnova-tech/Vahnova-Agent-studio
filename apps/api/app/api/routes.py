from fastapi import APIRouter

from app.agents.routes import router as agents_router
from app.auth.routes import router as auth_router
from app.executions.routes import router as executions_router
from app.planner.routes import router as planner_router

router = APIRouter()

router.include_router(
    auth_router,
    prefix="/auth",
    tags=["auth"],
)
router.include_router(
    planner_router,
    prefix="/planner",
    tags=["planner"],
)
router.include_router(
    agents_router,
    prefix="/agents",
    tags=["agents"],
)
router.include_router(
    executions_router,
    prefix="/executions",
    tags=["executions"],
)
