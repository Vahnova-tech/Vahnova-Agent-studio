import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Zap, Bell, Play, Loader2, Calendar, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { generateWorkflow, WorkflowStep } from "@/lib/vahnova-data";
import { toast } from "sonner";

const stepIcons = {
  trigger: Calendar,
  action: Zap,
  notify: Bell,
};

export function CreateAgentModal({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const [prompt, setPrompt] = useState("");
  const [thinking, setThinking] = useState(false);
  const [workflow, setWorkflow] = useState<WorkflowStep[] | null>(null);

  const reset = () => {
    setPrompt("");
    setWorkflow(null);
    setThinking(false);
  };

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setThinking(true);
    setWorkflow(null);
    setTimeout(() => {
      setWorkflow(generateWorkflow(prompt));
      setThinking(false);
    }, 1600);
  };

  const handleDeploy = () => {
    toast.success("Agent deployed", { description: "Your new agent is now active." });
    onOpenChange(false);
    setTimeout(reset, 300);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v) setTimeout(reset, 300); }}>
      <DialogContent className="max-w-2xl border-border/60 bg-card/95 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md gradient-violet flex items-center justify-center">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </div>
            Create AI Agent
          </DialogTitle>
          <DialogDescription>Describe what your agent should do. Vahnova will design the workflow.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">What should this AI agent do?</label>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Monitor Injective whale wallets every 6 hours and summarize large transactions."
              className="min-h-[100px] resize-none bg-muted/30 border-border/60 focus-visible:ring-primary/40"
            />
          </div>

          <AnimatePresence mode="wait">
            {thinking && (
              <motion.div
                key="thinking"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-lg border border-border/50 bg-muted/20 p-4 flex items-center gap-3"
              >
                <div className="relative">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  <span className="absolute inset-0 rounded-full gradient-violet blur-md opacity-50 animate-ai-pulse -z-10" />
                </div>
                <div>
                  <p className="text-sm font-medium">Designing workflow…</p>
                  <p className="text-[11px] text-muted-foreground">Analyzing intent · selecting tools · scheduling</p>
                </div>
              </motion.div>
            )}

            {workflow && (
              <motion.div
                key="workflow"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-border/50 bg-muted/10 p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Generated Workflow</h4>
                  <span className="text-[10px] text-success flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" /> ready to deploy
                  </span>
                </div>
                <ol className="space-y-2">
                  {workflow.map((step, i) => {
                    const Icon = stepIcons[step.kind];
                    return (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 * i }}
                        className="flex items-start gap-3 rounded-md border border-border/40 bg-background/40 p-2.5"
                      >
                        <div className="h-7 w-7 rounded-md bg-primary/15 text-primary flex items-center justify-center shrink-0">
                          <Icon className="h-3.5 w-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{step.title}</p>
                          <p className="text-[11px] text-muted-foreground">{step.detail}</p>
                        </div>
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground/70 font-mono">{step.kind}</span>
                      </motion.li>
                    );
                  })}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            {workflow ? (
              <Button onClick={handleDeploy} className="gradient-violet text-white border-0 btn-glow gap-2">
                <Play className="h-3.5 w-3.5" /> Deploy Agent
              </Button>
            ) : (
              <Button onClick={handleGenerate} disabled={!prompt.trim() || thinking} className="gradient-violet text-white border-0 btn-glow gap-2">
                {thinking ? "Generating…" : "Generate Workflow"} <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}