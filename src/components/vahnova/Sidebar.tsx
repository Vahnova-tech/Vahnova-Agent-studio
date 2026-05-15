import { NavLink } from "react-router-dom";
import { LayoutDashboard, Bot, ScrollText, Settings, Plus, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/store/auth";

const items = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/agents", label: "Agents", icon: Bot },
  { to: "/logs", label: "Logs", icon: ScrollText },
  { to: "/profile", label: "Profile", icon: UserRound },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ onCreate }: { onCreate?: () => void }) {
  const { session } = useAuth();

  return (
    <motion.aside
      initial={{ x: -16, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="hidden md:flex w-56 shrink-0 flex-col border-r border-border/40 bg-background/40 backdrop-blur-xl"
    >
      <div className="px-4 pt-5 pb-4">
        <Button onClick={onCreate} className="w-full gradient-violet text-white border-0 btn-glow gap-2 justify-start">
          <Plus className="h-4 w-4" /> New Agent
        </Button>
      </div>
      <nav className="flex-1 px-2 space-y-0.5">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-all ${
                isActive
                  ? "bg-muted/60 text-foreground shadow-[inset_0_0_0_1px_hsl(var(--border))]"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              }`
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-3 m-3 rounded-lg border border-border/40 bg-muted/20">
        <div className="flex items-center gap-2 text-xs min-w-0">
          <span className="h-1.5 w-1.5 rounded-full bg-success glow-dot shrink-0" />
          <span className="text-muted-foreground truncate">{session?.user.workspaceName ?? "Workspace ready"}</span>
        </div>
        <p className="mt-1 text-[10px] text-muted-foreground/70 font-mono">{session?.user.role ?? "Operator"} · local session</p>
      </div>
    </motion.aside>
  );
}
