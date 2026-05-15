import { motion } from "framer-motion";
import { activity } from "@/lib/vahnova-data";
import { StatusBadge } from "./StatusBadge";

export function ActivityFeed() {
  return (
    <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/40">
        <h3 className="text-sm font-semibold">Recent Activity</h3>
        <span className="text-[10px] text-muted-foreground font-mono flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" /> live
        </span>
      </div>
      <div className="divide-y divide-border/30">
        {activity.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            className="flex items-start gap-3 px-4 py-2.5 hover:bg-muted/20 transition-colors"
          >
            <StatusBadge status={item.status} className="mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm truncate">{item.message}</p>
              <p className="text-[10px] text-muted-foreground">
                <span className="text-muted-foreground/80">{item.agent}</span> · {item.time}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}