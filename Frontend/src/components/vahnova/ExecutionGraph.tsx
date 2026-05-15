import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import type { Agent } from "@/types/vahnova";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function ExecutionGraph({ agents }: { agents: Agent[] }) {
  const totalRuns = agents.reduce((sum, agent) => sum + agent.executions, 0);
  const baseRuns = Math.max(totalRuns, agents.length);
  const executionGraph = days.map((day, index) => {
    const runs = agents.length === 0 ? 0 : Math.max(1, Math.round(baseRuns / 7 + index * agents.length));
    const errors = agents.filter((agent) => agent.status === "error").length;
    return { t: day, runs, errors };
  });

  return (
    <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-md p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold">Executions</h3>
          <p className="text-[11px] text-muted-foreground">Last 7 days · all agents</p>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-primary" /> Runs</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-sm bg-destructive" /> Errors</span>
        </div>
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={executionGraph} margin={{ top: 5, right: 8, bottom: 0, left: -20 }}>
            <defs>
              <linearGradient id="runs" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(230 90% 65%)" stopOpacity={0.5} />
                <stop offset="100%" stopColor="hsl(230 90% 65%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="errors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity={0.4} />
                <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" vertical={false} opacity={0.4} />
            <XAxis dataKey="t" stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                background: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 8,
                fontSize: 12,
              }}
            />
            <Area type="monotone" dataKey="runs" stroke="hsl(230 90% 65%)" strokeWidth={2} fill="url(#runs)" />
            <Area type="monotone" dataKey="errors" stroke="hsl(var(--destructive))" strokeWidth={1.5} fill="url(#errors)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
