import { motion } from "framer-motion";
import { LayoutDashboard, Brain, History, Settings } from "lucide-react";
import { useState } from "react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Brain, label: "Strategies", active: false },
  { icon: History, label: "History", active: false },
  { icon: Settings, label: "Settings", active: false },
];

export function DashboardSidebar() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="hidden lg:flex w-14 flex-col items-center gap-1.5 py-4 border-r border-border/30"
    >
      {navItems.map((item, i) => (
        <motion.button
          key={item.label}
          onClick={() => setActiveIndex(i)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`group relative flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-200 ${
            activeIndex === i
              ? "bg-primary/20 text-primary shadow-[0_0_12px_hsl(230,80%,62%,0.2)]"
              : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
          }`}
        >
          {activeIndex === i && (
            <motion.div
              layoutId="sidebar-active"
              className="absolute inset-0 rounded-lg bg-primary/10 border border-primary/20"
              transition={{ type: "spring", duration: 0.4 }}
            />
          )}
          <item.icon className="relative z-10 h-4 w-4" />
          <span className="absolute left-12 whitespace-nowrap rounded-md bg-popover/95 backdrop-blur-sm px-2 py-1 text-[10px] font-medium text-popover-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100 pointer-events-none border border-border/50">
            {item.label}
          </span>
        </motion.button>
      ))}
    </motion.aside>
  );
}
