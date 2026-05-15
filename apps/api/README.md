# Vahnova Agent Studio API

Backend-only MVP for AI workflow planning, agent execution, scheduling, logs, Injective integrations, notifications, and simple persistent agent memory.

## Stack

- FastAPI
- PostgreSQL
- SQLAlchemy
- APScheduler
- OpenAI SDK
- Alembic
- httpx

## Setup

```bash
cd apps/api
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Update `.env`:

```env
OPENAI_API_KEY=your_key_here
DATABASE_URL=postgresql://postgres:password@localhost/vahnova
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000,http://localhost:8080,http://127.0.0.1:8080
```

## Run

```bash
uvicorn app.main:app --reload
```

Health check:

```bash
curl http://127.0.0.1:8000/
```

Planner demo:

```bash
curl -X POST http://127.0.0.1:8000/planner/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Track Injective whale wallets every 6 hours and summarize large transactions."}'
```

## MVP Scope

Build one reliable agent workflow first:

1. Generate an AI workflow plan.
2. Save it as an agent.
3. Execute one workflow.
4. Store execution logs.
5. Add scheduling for repeat runs.

Avoid multi-agent swarms, vector databases, memory graphs, and complex orchestration until the core demo is polished.
