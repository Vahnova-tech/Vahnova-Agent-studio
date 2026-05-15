from fastapi import FastAPI

from app.api.routes import router
from app.scheduler.service import scheduler_service

app = FastAPI(
    title="Vahnova Agent Studio API",
    version="0.1.0",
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
