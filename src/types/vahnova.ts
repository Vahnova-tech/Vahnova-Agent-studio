export type AgentStatus = "active" | "paused" | "error" | "draft";
export type ExecutionStatus = "queued" | "running" | "succeeded" | "failed";
export type WorkflowStepKind = "trigger" | "action" | "notify";

export interface WorkflowStep {
  kind: WorkflowStepKind;
  title: string;
  detail: string;
}

export interface Workflow {
  name: string;
  description: string;
  trigger: string;
  schedule: string;
  actions: string[];
  notifications: string[];
  steps: WorkflowStep[];
}

export interface PlannerResponse {
  name: string;
  description: string;
  trigger: string;
  schedule: string;
  actions: string[];
  notifications: string[];
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  schedule: string;
  workflow: Workflow;
  prompt: string;
  createdAt: string;
  executions: number;
  lastRun: string;
  successRate: number;
}

export interface Execution {
  id: string;
  agentId: string;
  agentName: string;
  status: ExecutionStatus;
  output?: string;
  startedAt?: string;
  finishedAt?: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  workspaceName: string;
  role: string;
  avatarInitials: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthSession {
  user: UserProfile;
  profileComplete: boolean;
}
