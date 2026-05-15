import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Zap, MoreHorizontal } from "lucide-react";
import type { Agent } from "@/types/vahnova";
import { StatusBadge } from "./StatusBadge";

export function AgentCard({ agent, index = 0 }: { agent: Agent; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.04 * index }}
    >
      <Link
        to={`/agent/${agent.id}`}
        className="group block rounded-xl border border-border/50 bg-card/40 backdrop-blur-md p-4 hover:border-border hover:bg-card/60 transition-all"
      >
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-8 w-8 rounded-md gradient-violet flex items-center justify-center text-xs font-semibold text-white shrink-0">
              {agent.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold truncate group-hover:text-primary transition-colors">{agent.name}</h3>
              <p className="text-[10px] text-muted-foreground font-mono">{agent.id}</p>
            </div>
          </div>
          <MoreHorizontal className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3 min-h-[32px]">{agent.description}</p>
        <div className="flex items-center justify-between">
          <StatusBadge status={agent.status} />
          <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {agent.schedule}</span>
            <span className="flex items-center gap-1"><Zap className="h-3 w-3" /> {agent.executions.toLocaleString()}</span>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-border/40 flex items-center justify-between text-[10px] text-muted-foreground">
          <span>Last run · {agent.lastRun}</span>
          <span className="text-success">{agent.successRate}% success</span>
        </div>
      </Link>
    </motion.div>
  );
}
