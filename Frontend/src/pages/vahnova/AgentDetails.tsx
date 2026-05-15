import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Play, Pause, Trash2, Calendar, Zap, Bell, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/vahnova/StatusBadge";
import { agents, logs as allLogs } from "@/lib/vahnova-data";
import { toast } from "sonner";

const stepIcons = { trigger: Calendar, action: Zap, notify: Bell };

export default function AgentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const agent = agents.find((a) => a.id === id);

  if (!agent) {
    return (
      <div className="text-center py-20">
        <p className="text-sm text-muted-foreground">Agent not found.</p>
        <Link to="/agents" className="text-primary text-sm mt-2 inline-block">Back to agents</Link>
      </div>
    );
  }

  const workflow = [
    { kind: "trigger" as const, title: "Schedule trigger", detail: agent.schedule },
    { kind: "action" as const, title: "Fetch context", detail: "Pull whale wallet activity from Injective indexer" },
    { kind: "action" as const, title: "AI summarization", detail: "GPT-4o-mini extracts notable transfers > $250k" },
    { kind: "notify" as const, title: "Notify", detail: "Post digest to Slack #whale-alerts" },
  ];

  const recentLogs = allLogs.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="gap-1.5">
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </Button>
      </div>

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-3">
          <div className="h-12 w-12 rounded-lg gradient-violet flex items-center justify-center text-white font-semibold">
            {agent.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">{agent.name}</h1>
              <StatusBadge status={agent.status} />
            </div>
            <p className="text-sm text-muted-foreground mt-1 max-w-xl">{agent.description}</p>
            <p className="text-[11px] text-muted-foreground/70 font-mono mt-1">{agent.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => toast.success("Agent triggered", { description: "Run started." })} className="gradient-violet text-white border-0 btn-glow gap-1.5">
            <Play className="h-3.5 w-3.5" /> Run now
          </Button>
          <Button variant="outline" onClick={() => toast("Agent paused")} className="gap-1.5">
            <Pause className="h-3.5 w-3.5" /> Pause
          </Button>
          <Button variant="ghost" size="icon" onClick={() => toast.error("Delete confirmation required")}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Executions", value: agent.executions.toLocaleString() },
          { label: "Success rate", value: `${agent.successRate}%` },
          { label: "Schedule", value: agent.schedule },
          { label: "Last run", value: agent.lastRun },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-md p-3">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-lg font-semibold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-md p-4">
            <h3 className="text-sm font-semibold mb-3">Workflow</h3>
            <ol className="relative space-y-2 before:absolute before:left-[18px] before:top-3 before:bottom-3 before:w-px before:bg-border/60">
              {workflow.map((step, i) => {
                const Icon = stepIcons[step.kind];
                return (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="relative flex items-start gap-3 rounded-md border border-border/40 bg-background/50 p-2.5 ml-0"
                  >
                    <div className="relative h-8 w-8 rounded-md bg-primary/15 text-primary flex items-center justify-center shrink-0 z-10">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{step.title}</p>
                      <p className="text-[11px] text-muted-foreground">{step.detail}</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground/70 font-mono">{step.kind}</span>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-md p-4">
            <h3 className="text-sm font-semibold mb-3">Recent Executions</h3>
            <div className="divide-y divide-border/40">
              {recentLogs.map((log) => (
                <div key={log.id} className="flex items-center gap-3 py-2.5 text-xs">
                  <StatusBadge status={log.status} />
                  <span className="font-mono text-muted-foreground">{log.id}</span>
                  <span className="flex-1 text-muted-foreground">{log.startedAt}</span>
                  <span className="font-mono text-muted-foreground">{log.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-md p-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <h3 className="text-sm font-semibold">AI Summary</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Over the last 24 hours, this agent processed <span className="text-foreground font-medium">142 events</span> across 8
              monitored wallets. Notable activity: 3 transfers exceeding <span className="text-foreground font-medium">$1.2M</span> on
              Injective. No anomalies detected. Suggested action: increase polling frequency to every 4h during high volatility.
            </p>
          </div>

          <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-md p-4">
            <h3 className="text-sm font-semibold mb-3">Schedule Settings</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-muted-foreground">Cadence</span><span className="font-mono">{agent.schedule}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Timezone</span><span className="font-mono">UTC</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Retries</span><span className="font-mono">3 · backoff</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Timeout</span><span className="font-mono">120s</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}