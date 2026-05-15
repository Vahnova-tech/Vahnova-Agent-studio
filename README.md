# Vahnova Agent Studio

Vahnova Agent Studio is a full-stack AI SaaS dashboard for creating, previewing, and managing automated AI agents. Users describe what they want an agent to do in plain English, and the app turns that request into a structured workflow with triggers, schedules, actions, and notifications.

## What The Project Does

The app helps users:

- Sign in and create a workspace profile.
- Create AI agents from natural language prompts.
- Send prompts to the FastAPI backend planner.
- Preview generated workflow JSON in a polished UI.
- Save generated agents locally.
- View agents, workflow details, activity, logs, and workspace settings.

Example prompt:

```text
Track Injective whale wallets every 6 hours and summarize large transactions.
```

The backend returns a workflow shaped like:

```json
{
  "name": "Injective Whale Tracker",
  "description": "Tracks whale wallet activity and summarizes transactions.",
  "trigger": "scheduled",
  "schedule": "every 6 hours",
  "actions": ["fetch_wallet_activity", "analyze_transactions", "generate_summary"],
  "notifications": ["dashboard"]
}
```

## How Users Interact With It

1. Open the frontend app.
2. Log in with an email address.
3. Complete profile setup with name, workspace, and role.
4. Open the dashboard.
5. Click **New Agent**.
6. Describe the automation in plain English.
7. Wait while the AI planner generates a workflow.
8. Review the generated workflow preview.
9. Save the agent.
10. View the saved agent in the Agents, Logs, Dashboard, and Details screens.

## How AI Is Used

AI is used in the planner flow. The frontend sends the user's natural language prompt to the backend endpoint:

```http
POST /planner/generate
```

The FastAPI backend calls the OpenAI SDK with a system prompt that asks the model to convert the user's request into structured JSON. The generated JSON is then rendered by the frontend as a workflow preview.

The AI is responsible for:

- Understanding the user's automation goal.
- Naming and describing the agent.
- Choosing a trigger type.
- Inferring a schedule.
- Generating workflow actions.
- Suggesting notification channels.

The app does not yet use multi-agent orchestration, vector databases, memory graphs, or complex autonomous execution. The MVP focuses on one reliable workflow generation path.

## Project Structure

```text
Frontend/
  src/
    lib/
      api.ts        # Reusable API client
      planner.ts    # Planner API service
      auth.ts       # Login/profile API helpers
    store/
      agents.ts     # Persistent generated-agent store
      auth.ts       # Persistent auth/profile store
    pages/
      auth/         # Login and profile setup
      vahnova/      # Dashboard, agents, logs, settings, profile

apps/api/
  app/
    auth/           # Login and profile routes
    planner/        # AI workflow planner route and service
    agents/         # Agent API routes
    executions/     # Execution API routes
    models/         # SQLAlchemy models
```

## Environment Variables

Frontend:

```env
VITE_API_URL=http://localhost:8000
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Backend:

```env
OPENAI_API_KEY=your_key_here
DATABASE_URL=postgresql://postgres:password@localhost/vahnova
```

## Run Locally

Backend:

```bash
cd apps/api
source .venv/bin/activate
uvicorn app.main:app --reload
```

Frontend:

```bash
cd Frontend
corepack npm install
corepack npm run dev
```

Open the frontend URL shown by Vite, then log in and create a profile.

## Notes

- The frontend stores login/profile and generated agents in local storage for the MVP.
- Backend profile persistence is available when Postgres is running and migrations are applied.
- The planner requires a valid `OPENAI_API_KEY`.
- If the backend is unavailable, the frontend shows graceful error states and can still create a local profile session.