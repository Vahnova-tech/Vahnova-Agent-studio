import { useSyncExternalStore } from "react";
import type { Agent, PlannerResponse, Workflow } from "@/types/vahnova";
import { workflowFromPlannerResponse } from "@/lib/planner";

const STORAGE_KEY = "vahnova.agents.v1";

interface AgentsSnapshot {
  agents: Agent[];
}

type Listener = () => void;

let snapshot: AgentsSnapshot = {
  agents: readStoredAgents(),
};

const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((listener) => listener());
}

function readStoredAgents(): Agent[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persist(agents: Agent[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(agents));
}

function setAgents(agents: Agent[]) {
  snapshot = { agents };
  persist(agents);
  emit();
}

function createId(name: string) {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 42);
  return `${slug || "agent"}-${crypto.randomUUID().slice(0, 8)}`;
}

export function createAgentFromPlan(prompt: string, plan: PlannerResponse): Agent {
  const workflow: Workflow = workflowFromPlannerResponse(plan);
  return {
    id: createId(plan.name),
    name: plan.name || "Untitled Agent",
    description: plan.description || prompt,
    status: "draft",
    schedule: plan.schedule || "Manual",
    workflow,
    prompt,
    createdAt: new Date().toISOString(),
    executions: 0,
    lastRun: "Never",
    successRate: 100,
  };
}

export const agentsStore = {
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return snapshot;
  },
  getServerSnapshot() {
    return { agents: [] };
  },
  addAgent(agent: Agent) {
    setAgents([agent, ...snapshot.agents]);
  },
  updateAgent(agentId: string, patch: Partial<Agent>) {
    setAgents(snapshot.agents.map((agent) => (agent.id === agentId ? { ...agent, ...patch } : agent)));
  },
  removeAgent(agentId: string) {
    setAgents(snapshot.agents.filter((agent) => agent.id !== agentId));
  },
};

export function useAgents() {
  return useSyncExternalStore(
    agentsStore.subscribe,
    agentsStore.getSnapshot,
    agentsStore.getServerSnapshot,
  );
}
