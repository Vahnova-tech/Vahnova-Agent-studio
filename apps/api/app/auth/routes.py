from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.user import User
from app.schemas.user import LoginRequest, ProfileUpsert, UserRead

router = APIRouter()


def initials_for(name: str, email: str) -> str:
    source = name.strip() or email.split("@")[0]
    parts = [part for part in source.replace(".", " ").replace("_", " ").split(" ") if part]
    initials = "".join(part[0].upper() for part in parts[:2])
    return initials or "VN"


@router.post("/login", response_model=UserRead)
def login(payload: LoginRequest, db: Session = Depends(get_db)) -> User:
    user = db.scalar(select(User).where(User.email == payload.email.lower()))
    if user is not None:
        return user

    name = payload.name or payload.email.split("@")[0].replace(".", " ").title()
    user = User(
        email=payload.email.lower(),
        name=name,
        workspace_name="Vahnova Workspace",
        role="Founder",
        avatar_initials=initials_for(name, payload.email),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.put("/profile", response_model=UserRead)
def upsert_profile(payload: ProfileUpsert, db: Session = Depends(get_db)) -> User:
    user = db.scalar(select(User).where(User.email == payload.email.lower()))

    if user is None:
        user = User(email=payload.email.lower())
        db.add(user)

    user.name = payload.name
    user.workspace_name = payload.workspace_name
    user.role = payload.role
    user.avatar_initials = initials_for(payload.name, payload.email)

    db.commit()
    db.refresh(user)
    return user


@router.get("/profile/{email}", response_model=UserRead)
def get_profile(email: str, db: Session = Depends(get_db)) -> User:
    user = db.scalar(select(User).where(User.email == email.lower()))
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found.")
    return user
