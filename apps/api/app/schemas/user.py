from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr


class LoginRequest(BaseModel):
    email: EmailStr
    name: str | None = None


class ProfileUpsert(BaseModel):
    email: EmailStr
    name: str
    workspace_name: str
    role: str = "Founder"


class UserRead(BaseModel):
    id: UUID
    email: EmailStr
    name: str
    workspace_name: str
    role: str
    avatar_initials: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
