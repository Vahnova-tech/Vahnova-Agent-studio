from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class AgentCreate(BaseModel):
    name: str
    description: str | None = None
    workflow_json: dict
    status: str = "draft"


class AgentRead(AgentCreate):
    id: UUID
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
