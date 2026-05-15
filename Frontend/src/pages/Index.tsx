import { useState, useEffect } from "react";
import { useWallet } from "@/hooks/use-wallet";
import { TopNav } from "@/components/dashboard/TopNav";
import { DashboardSidebar } from "@/components/dashboard/Sidebar";
import { PortfolioCard } from "@/components/dashboard/PortfolioCard";
import { RiskProfileSelector } from "@/components/dashboard/RiskProfileSelector";
import { AIStrategyCard } from "@/components/dashboard/AIStrategyCard";
import { ExecutionPanel } from "@/components/dashboard/ExecutionPanel";
import { ActivityLog } from "@/components/dashboard/ActivityLog";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { RiskLevel } from "@/lib/mock-data";

export default function Index() {
  const wallet = useWallet();
  const [riskLevel, setRiskLevel] = useState<RiskLevel>("medium");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (wallet.connected) {
      setLoading(true);
      const timer = setTimeout(() => setLoading(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [wallet.connected]);

  return (
    <div className="min-h-screen bg-background">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-accent/5 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-primary/[0.02] blur-[150px]" />
      </div>

      <div className="relative z-10">
        <TopNav
          connected={wallet.connected}
          connecting={wallet.connecting}
          address={wallet.shortenedAddress}
          network={wallet.network}
          onConnect={wallet.connect}
          onDisconnect={wallet.disconnect}
        />

        <div className="flex">
          <DashboardSidebar />

          <main className="flex-1 p-3 lg:p-5 max-w-[1400px] mx-auto w-full">
            {!wallet.connected ? (
              <EmptyState type="no-wallet" onAction={wallet.connect} />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                <PortfolioCard loading={loading} />
                <RiskProfileSelector selected={riskLevel} onSelect={setRiskLevel} loading={loading} />
                <AIStrategyCard loading={loading} />
                <ExecutionPanel loading={loading} walletConnected={wallet.connected} />
                <ActivityLog loading={loading} />
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
