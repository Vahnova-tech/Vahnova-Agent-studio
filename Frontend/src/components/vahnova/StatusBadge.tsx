import { cn } from "@/lib/utils";

type Status = "active" | "paused" | "error" | "draft" | "success" | "failed" | "running" | "warning" | "info";

const styles: Record<Status, string> = {
  active: "bg-success/15 text-success border-success/30",
  success: "bg-success/15 text-success border-success/30",
  paused: "bg-muted/40 text-muted-foreground border-border",
  draft: "bg-muted/40 text-muted-foreground border-border",
  error: "bg-destructive/15 text-destructive border-destructive/30",
  failed: "bg-destructive/15 text-destructive border-destructive/30",
  warning: "bg-warning/15 text-warning border-warning/30",
  info: "bg-primary/15 text-primary border-primary/30",
  running: "bg-primary/15 text-primary border-primary/30",
};

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const isLive = status === "active" || status === "running";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
        styles[status],
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full bg-current", isLive && "animate-pulse glow-dot")} />
      {status}
    </span>
  );
}