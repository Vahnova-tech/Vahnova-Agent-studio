import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useAgents } from "@/store/agents";
import { StatusBadge } from "@/components/vahnova/StatusBadge";

export default function Logs() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const { agents } = useAgents();
  const logs = agents.map((agent) => ({
    id: `${agent.id}-workflow`,
    agent: agent.name,
    status: agent.status === "error" ? "failed" : agent.status === "active" ? "running" : "success",
    startedAt: new Date(agent.createdAt).toLocaleString(),
    duration: agent.executions ? "1.0s" : "pending",
    trigger: agent.workflow.trigger || "Manual",
    detail: agent.workflow.steps.map((step, index) => `Step ${index + 1}: ${step.title} · ${step.detail}`).join("\n"),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Logs</h1>
        <p className="text-sm text-muted-foreground mt-1">All agent executions across your workspace.</p>
      </div>

      <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-md overflow-hidden">
        <div className="grid grid-cols-[120px_1fr_1fr_140px_120px_24px] gap-3 px-4 py-2.5 border-b border-border/40 text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
          <div>Status</div>
          <div>Agent</div>
          <div>Started</div>
          <div>Trigger</div>
          <div>Duration</div>
          <div></div>
        </div>
        <div className="divide-y divide-border/30">
          {logs.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-muted-foreground">
              No execution logs yet. Create and run an agent to populate this view.
            </div>
          ) : logs.map((log) => {
            const isOpen = expanded === log.id;
            return (
              <div key={log.id}>
                <button
                  onClick={() => setExpanded(isOpen ? null : log.id)}
                  className="w-full grid grid-cols-[120px_1fr_1fr_140px_120px_24px] gap-3 px-4 py-2.5 items-center hover:bg-muted/20 transition-colors text-left"
                >
                  <StatusBadge status={log.status} />
                  <span className="text-sm truncate">{log.agent}</span>
                  <span className="text-xs text-muted-foreground font-mono">{log.startedAt}</span>
                  <span className="text-xs text-muted-foreground">{log.trigger}</span>
                  <span className="text-xs font-mono">{log.duration}</span>
                  <ChevronDown className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 py-3 bg-background/40 border-t border-border/30">
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Trace · {log.id}</p>
                        <pre className="text-xs font-mono text-muted-foreground whitespace-pre-wrap">{log.detail}</pre>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
