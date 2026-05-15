from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import router
from app.core.config import settings
from app.scheduler.service import scheduler_service

app = FastAPI(
    title="Vahnova Agent Studio API",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.on_event("startup")
async def startup() -> None:
    scheduler_service.start()


@app.on_event("shutdown")
async def shutdown() -> None:
    scheduler_service.shutdown()


@app.get("/")
async def root() -> dict[str, str]:
    return {"status": "running"}
