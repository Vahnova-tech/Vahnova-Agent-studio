from datetime import UTC, datetime
from uuid import UUID

from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.agent import Agent
from app.models.execution import Execution


class ExecutionService:
    def run_agent(self, db: Session, agent_id: UUID) -> Execution:
        agent = db.get(Agent, agent_id)
        if agent is None:
            raise HTTPException(status_code=404, detail="Agent not found.")

        execution = Execution(
            agent_id=agent.id,
            status="running",
            started_at=datetime.now(UTC),
        )
        db.add(execution)
        db.flush()

        try:
            actions = agent.workflow_json.get("actions", [])
            output = {
                "agent": agent.name,
                "actions": actions,
                "message": "Execution pipeline placeholder completed.",
            }
            execution.status = "succeeded"
            execution.output = str(output)
        except Exception as exc:
            execution.status = "failed"
            execution.output = str(exc)
        finally:
            execution.finished_at = datetime.now(UTC)
            db.commit()
            db.refresh(execution)

        return execution


execution_service = ExecutionService()
