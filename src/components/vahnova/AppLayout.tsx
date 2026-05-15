import { useState } from "react";
import { motion } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import { CreateAgentModal } from "./CreateAgentModal";
import { CommandPalette } from "./CommandPalette";

export function AppLayout() {
  const [createOpen, setCreateOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[400px] w-[800px] rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[500px] rounded-full bg-secondary/10 blur-[140px]" />
      </div>

      <div className="relative z-10 flex">
        <Sidebar onCreate={() => setCreateOpen(true)} />
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar onCommand={() => setPaletteOpen(true)} />
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 p-5 lg:p-8 max-w-[1400px] w-full mx-auto"
          >
            <Outlet context={{ openCreate: () => setCreateOpen(true) }} />
          </motion.main>
        </div>
      </div>

      <CreateAgentModal open={createOpen} onOpenChange={setCreateOpen} />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} onCreate={() => setCreateOpen(true)} />
    </div>
  );
}

export type LayoutContext = { openCreate: () => void };