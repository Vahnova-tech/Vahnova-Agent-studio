import { apiFetch } from "@/lib/api";
import type { PlannerResponse, Workflow, WorkflowStep } from "@/types/vahnova";

function labelFromAction(action: string): string {
  return action
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function workflowFromPlannerResponse(plan: PlannerResponse): Workflow {
  const actionSteps: WorkflowStep[] = plan.actions.map((action) => ({
    kind: "action",
    title: labelFromAction(action),
    detail: action,
  }));

  const notificationSteps: WorkflowStep[] = plan.notifications.length
    ? plan.notifications.map((notification) => ({
        kind: "notify",
        title: "Notify",
        detail: notification,
      }))
    : [{ kind: "notify", title: "Notify", detail: "Dashboard" }];

  return {
    ...plan,
    steps: [
      {
        kind: "trigger",
        title: plan.trigger || "Trigger",
        detail: plan.schedule || "Manual",
      },
      ...actionSteps,
      ...notificationSteps,
    ],
  };
}

export async function generatePlan(prompt: string): Promise<PlannerResponse> {
  return apiFetch<PlannerResponse>("/planner/generate", {
    method: "POST",
    body: JSON.stringify({ prompt }),
  });
}
