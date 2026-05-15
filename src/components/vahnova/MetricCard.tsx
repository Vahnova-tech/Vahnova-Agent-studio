import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  index?: number;
  icon?: React.ReactNode;
}

export function MetricCard({ label, value, delta, trend, index = 0, icon }: MetricCardProps) {
  const positive = trend === "up";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.35 }}
      className="group relative rounded-xl border border-border/50 bg-card/40 backdrop-blur-md p-4 overflow-hidden hover:border-border transition-all"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/10 blur-3xl" />
      </div>
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
        </div>
        {icon && <div className="text-muted-foreground/60">{icon}</div>}
      </div>
      <div className="relative mt-3 flex items-center gap-1 text-xs">
        {positive ? (
          <ArrowUpRight className="h-3 w-3 text-success" />
        ) : (
          <ArrowDownRight className="h-3 w-3 text-destructive" />
        )}
        <span className={positive ? "text-success" : "text-destructive"}>{delta}</span>
        <span className="text-muted-foreground">vs last week</span>
      </div>
    </motion.div>
  );
}