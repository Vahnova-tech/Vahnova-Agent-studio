export type AgentStatus = "active" | "paused" | "error" | "draft";

export interface Agent {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  schedule: string;
  executions: number;
  lastRun: string;
  successRate: number;
}

export const agents: Agent[] = [
  {
    id: "whale-watch",
    name: "Injective Whale Watcher",
    description: "Monitors Injective whale wallets every 6 hours and summarizes large transactions.",
    status: "active",
    schedule: "Every 6h",
    executions: 1284,
    lastRun: "12 min ago",
    successRate: 99.2,
  },
  {
    id: "github-digest",
    name: "GitHub Release Digest",
    description: "Aggregates new releases across watched repos and posts a daily digest to Slack.",
    status: "active",
    schedule: "Daily · 09:00",
    executions: 412,
    lastRun: "3 hours ago",
    successRate: 100,
  },
  {
    id: "support-triage",
    name: "Support Inbox Triage",
    description: "Classifies inbound tickets and routes urgent ones to on-call.",
    status: "active",
    schedule: "Realtime",
    executions: 8932,
    lastRun: "32 sec ago",
    successRate: 97.4,
  },
  {
    id: "lead-enricher",
    name: "Lead Enricher",
    description: "Enriches new HubSpot leads with company data and intent signals.",
    status: "paused",
    schedule: "On event",
    executions: 2105,
    lastRun: "2 days ago",
    successRate: 94.8,
  },
  {
    id: "uptime-sentinel",
    name: "Uptime Sentinel",
    description: "Pings critical endpoints and opens incidents on regression.",
    status: "error",
    schedule: "Every 1m",
    executions: 54290,
    lastRun: "44 sec ago",
    successRate: 99.97,
  },
  {
    id: "weekly-report",
    name: "Weekly Investor Report",
    description: "Compiles KPIs from Stripe, Postgres and Mixpanel into a weekly PDF.",
    status: "active",
    schedule: "Weekly · Mon",
    executions: 36,
    lastRun: "4 days ago",
    successRate: 100,
  },
];

export const overviewMetrics = [
  { label: "Active Agents", value: "24", delta: "+3", trend: "up" as const },
  { label: "Total Executions", value: "182,401", delta: "+12.4%", trend: "up" as const },
  { label: "Successful Runs", value: "98.7%", delta: "+0.3%", trend: "up" as const },
  { label: "AI Tasks Completed", value: "9,318", delta: "+847", trend: "up" as const },
];

export const executionGraph = [
  { t: "Mon", runs: 1840, errors: 12 },
  { t: "Tue", runs: 2120, errors: 9 },
  { t: "Wed", runs: 1995, errors: 22 },
  { t: "Thu", runs: 2480, errors: 14 },
  { t: "Fri", runs: 2890, errors: 7 },
  { t: "Sat", runs: 1620, errors: 4 },
  { t: "Sun", runs: 1340, errors: 3 },
];

export interface ActivityItem {
  id: string;
  agent: string;
  message: string;
  status: "success" | "warning" | "error" | "info";
  time: string;
}

export const activity: ActivityItem[] = [
  { id: "a1", agent: "Whale Watcher", message: "Detected 4 transfers > $1M on Injective", status: "success", time: "2m ago" },
  { id: "a2", agent: "Support Triage", message: "Escalated ticket #4821 to on-call", status: "info", time: "6m ago" },
  { id: "a3", agent: "Uptime Sentinel", message: "Recovered: api.vahnova.io", status: "warning", time: "11m ago" },
  { id: "a4", agent: "GitHub Digest", message: "Posted daily digest to #engineering", status: "success", time: "1h ago" },
  { id: "a5", agent: "Lead Enricher", message: "Paused by admin", status: "info", time: "2h ago" },
  { id: "a6", agent: "Weekly Report", message: "Generated investor_report_w19.pdf", status: "success", time: "4h ago" },
];

export interface LogEntry {
  id: string;
  agent: string;
  status: "success" | "failed" | "running";
  startedAt: string;
  duration: string;
  trigger: string;
  detail: string;
}

export const logs: LogEntry[] = Array.from({ length: 18 }).map((_, i) => {
  const agentNames = ["Whale Watcher", "Support Triage", "Uptime Sentinel", "GitHub Digest", "Lead Enricher", "Weekly Report"];
  const statuses: LogEntry["status"][] = ["success", "success", "success", "failed", "success", "running"];
  return {
    id: `log_${1000 + i}`,
    agent: agentNames[i % agentNames.length],
    status: statuses[i % statuses.length],
    startedAt: `2026-05-${String(15 - (i % 14)).padStart(2, "0")} ${String(23 - (i % 24)).padStart(2, "0")}:${String((i * 7) % 60).padStart(2, "0")}`,
    duration: `${(0.4 + (i % 9) * 0.3).toFixed(2)}s`,
    trigger: i % 3 === 0 ? "Schedule" : i % 3 === 1 ? "Webhook" : "Manual",
    detail: "Step 1: fetch context · Step 2: LLM reason · Step 3: dispatch action · Step 4: notify",
  };
});

export interface WorkflowStep {
  kind: "trigger" | "action" | "notify";
  title: string;
  detail: string;
}

export function generateWorkflow(prompt: string): WorkflowStep[] {
  const p = prompt.toLowerCase();
  const schedule = p.match(/every\s+(\d+)\s*(min|minute|hour|day)/);
  const trig = schedule ? `Every ${schedule[1]} ${schedule[2]}${schedule[2].endsWith("s") ? "" : "s"}` : "On schedule · Every 6 hours";
  return [
    { kind: "trigger", title: "Trigger", detail: trig },
    { kind: "action", title: "Fetch context", detail: "Pull source data via connectors and APIs" },
    { kind: "action", title: "AI reasoning", detail: "GPT-4o-mini classifies, summarizes and decides next action" },
    { kind: "action", title: "Execute", detail: "Run downstream actions (DB writes, API calls, scripts)" },
    { kind: "notify", title: "Notify", detail: "Send summary to Slack #ops and email digest" },
  ];
}