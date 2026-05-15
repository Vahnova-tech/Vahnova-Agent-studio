import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Fuel, TrendingUp, X, Loader2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { aiStrategy } from "@/lib/mock-data";
import { GlassCard } from "./GlassCard";
import { toast } from "sonner";
import { SkeletonBlock } from "./SkeletonBlock";

interface ExecutionPanelProps {
  loading?: boolean;
  walletConnected: boolean;
}

export function ExecutionPanel({ loading, walletConnected }: ExecutionPanelProps) {
  const [showModal, setShowModal] = useState(false);
  const [executing, setExecuting] = useState(false);

  const handleExecute = async () => {
    setExecuting(true);
    await new Promise((r) => setTimeout(r, 2500));
    setExecuting(false);
    setShowModal(false);
    toast.success("Strategy executed successfully!", {
      description: "Your portfolio has been rebalanced.",
    });
  };

  if (loading) {
    return (
      <GlassCard>
        <SkeletonBlock className="h-4 w-24 mb-3" />
        <SkeletonBlock className="h-8 w-full mb-2" />
        <SkeletonBlock className="h-8 w-full mb-3" />
        <SkeletonBlock className="h-9 w-full" />
      </GlassCard>
    );
  }

  return (
    <>
      <GlassCard delay={0.15}>
        <h3 className="mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Execute</h3>

        <div className="mb-2 flex items-center justify-between rounded-lg bg-muted/20 px-3 py-2">
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Fuel className="h-3 w-3" />
            Est. Gas Fee
          </div>
          <span className="font-mono text-[11px]">{aiStrategy.estimatedGas} ETH</span>
        </div>

        <div className="mb-3 flex items-center justify-between rounded-lg bg-muted/20 px-3 py-2">
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <TrendingUp className="h-3 w-3" />
            Expected Yield
          </div>
          <span className="font-mono text-[11px] text-success">{aiStrategy.estimatedYield}% APY</span>
        </div>

        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
          <Button
            onClick={() => walletConnected ? setShowModal(true) : toast.error("Connect your wallet first")}
            className="w-full gradient-primary border-0 text-primary-foreground btn-glow gap-2 h-9 text-sm"
          >
            <Rocket className="h-3.5 w-3.5" />
            Execute Strategy
          </Button>
        </motion.div>
      </GlassCard>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
            onClick={() => !executing && setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card w-full max-w-sm p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-base font-semibold">Confirm Execution</h3>
                <button onClick={() => !executing && setShowModal(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mb-3 space-y-1.5">
                {aiStrategy.allocations.map((a) => (
                  <div key={a.name} className="flex justify-between rounded-md bg-muted/20 px-3 py-1.5 text-sm">
                    <span className="text-muted-foreground">{a.name}</span>
                    <span className="font-mono text-xs">{a.percentage}%</span>
                  </div>
                ))}
              </div>

              <div className="mb-3 flex justify-between text-[11px] text-muted-foreground px-1">
                <span>Gas: ~{aiStrategy.estimatedGas} ETH</span>
                <span>Yield: ~{aiStrategy.estimatedYield}% APY</span>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 border-glass-border"
                  onClick={() => setShowModal(false)}
                  disabled={executing}
                >
                  Cancel
                </Button>
                <motion.div className="flex-1" whileTap={{ scale: 0.97 }}>
                  <Button
                    onClick={handleExecute}
                    disabled={executing}
                    size="sm"
                    className="w-full gradient-primary border-0 text-primary-foreground gap-1.5"
                  >
                    {executing ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Executing...
                      </>
                    ) : (
                      "Confirm"
                    )}
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
