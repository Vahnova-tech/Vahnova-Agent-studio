from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.executions.service import execution_service
from app.models.execution import Execution
from app.schemas.execution import ExecutionCreate, ExecutionRead

router = APIRouter()


@router.post("", response_model=ExecutionRead, status_code=status.HTTP_201_CREATED)
def create_execution(
    payload: ExecutionCreate,
    db: Session = Depends(get_db),
) -> Execution:
    return execution_service.run_agent(db=db, agent_id=payload.agent_id)


@router.get("", response_model=list[ExecutionRead])
def list_executions(db: Session = Depends(get_db)) -> list[Execution]:
    return list(db.scalars(select(Execution).order_by(Execution.created_at.desc())))


@router.get("/{execution_id}", response_model=ExecutionRead)
def get_execution(execution_id: UUID, db: Session = Depends(get_db)) -> Execution:
    execution = db.get(Execution, execution_id)
    if execution is None:
        raise HTTPException(status_code=404, detail="Execution not found.")
    return execution
