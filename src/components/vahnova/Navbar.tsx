import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, Bell, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/store/auth";

export function Navbar({ onCommand }: { onCommand?: () => void }) {
  const { session } = useAuth();
  const user = session?.user;

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-border/40 bg-background/60 backdrop-blur-xl px-5 py-3"
    >
      <div className="flex items-center gap-2.5">
        <div className="relative flex h-7 w-7 items-center justify-center rounded-md gradient-violet">
          <Sparkles className="h-3.5 w-3.5 text-white" />
          <span className="absolute inset-0 rounded-md gradient-violet blur-md opacity-40 -z-10" />
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-base font-semibold tracking-tight">Vahnova</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Agent Studio</span>
        </div>
      </div>

      <div className="hidden md:flex flex-1 max-w-md mx-6">
        <button
          onClick={onCommand}
          className="group flex w-full items-center gap-2 rounded-md border border-border/50 bg-muted/30 px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted/50 hover:border-border transition-all"
        >
          <Search className="h-3.5 w-3.5" />
          <span className="flex-1 text-left">Search agents, logs, settings…</span>
          <kbd className="font-mono text-[10px] rounded border border-border/60 px-1.5 py-0.5 bg-background/60">⌘K</kbd>
        </button>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="h-8 w-8 relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-primary glow-dot" />
        </Button>
        <Link to="/profile" className="flex items-center gap-2 rounded-full border border-border/40 bg-muted/20 px-1.5 py-1 hover:bg-muted/40 transition-colors">
          <div className="h-7 w-7 rounded-full gradient-violet flex items-center justify-center text-xs font-semibold text-white">
            {user?.avatarInitials ?? "VN"}
          </div>
          <span className="hidden lg:block pr-2 text-xs text-muted-foreground max-w-[120px] truncate">{user?.workspaceName ?? "Workspace"}</span>
        </Link>
      </div>
    </motion.header>
  );
}
