import { useOutletContext } from "react-router-dom";
import { Bot, Zap, CheckCircle2, Sparkles, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/vahnova/MetricCard";
import { ActivityFeed } from "@/components/vahnova/ActivityFeed";
import { ExecutionGraph } from "@/components/vahnova/ExecutionGraph";
import { useAgents } from "@/store/agents";
import type { LayoutContext } from "@/components/vahnova/AppLayout";

const icons = [Bot, Zap, CheckCircle2, Sparkles];

export default function Dashboard() {
  const ctx = useOutletContext<LayoutContext>();
  const { agents } = useAgents();
  const activeAgents = agents.filter((agent) => agent.status === "active").length;
  const totalExecutions = agents.reduce((sum, agent) => sum + agent.executions, 0);
  const averageSuccess =
    agents.length === 0 ? 100 : agents.reduce((sum, agent) => sum + agent.successRate, 0) / agents.length;
  const overviewMetrics = [
    { label: "Active Agents", value: String(activeAgents), delta: agents.length ? `${agents.length} total` : "Start here", trend: "up" as const },
    { label: "Total Executions", value: totalExecutions.toLocaleString(), delta: "local workspace", trend: "up" as const },
    { label: "Successful Runs", value: `${averageSuccess.toFixed(1)}%`, delta: "estimated", trend: "up" as const },
    { label: "AI Workflows", value: String(agents.length), delta: agents.length ? "generated" : "none yet", trend: "up" as const },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
          <p className="text-sm text-muted-foreground mt-1">Real-time pulse across your agent fleet.</p>
        </div>
        <Button onClick={ctx?.openCreate} className="gradient-violet text-white border-0 btn-glow gap-2">
          <Plus className="h-4 w-4" /> New Agent
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {overviewMetrics.map((m, i) => {
          const Icon = icons[i];
          return <MetricCard key={m.label} {...m} index={i} icon={<Icon className="h-4 w-4" />} />;
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <ExecutionGraph agents={agents} />
          <SystemStatus />
        </div>
        <div>
          <ActivityFeed agents={agents} onCreate={ctx?.openCreate} />
        </div>
      </div>
    </div>
  );
}

function SystemStatus() {
  const services = [
    { name: "AI Gateway", status: "operational", latency: "184ms" },
    { name: "Workers (eu-west)", status: "operational", latency: "12ms" },
    { name: "Postgres", status: "operational", latency: "4ms" },
    { name: "Webhooks", status: "degraded", latency: "612ms" },
  ];
  return (
    <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-md p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold">System Status</h3>
        <span className="text-[10px] text-muted-foreground font-mono">updated 12s ago</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {services.map((s) => {
          const ok = s.status === "operational";
          return (
            <div key={s.name} className="rounded-md border border-border/40 bg-background/40 p-2.5">
              <div className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${ok ? "bg-success animate-pulse" : "bg-warning"}`} />
                <span className="text-[11px] text-muted-foreground">{s.name}</span>
              </div>
              <p className="mt-1 text-sm font-medium">{s.latency}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
