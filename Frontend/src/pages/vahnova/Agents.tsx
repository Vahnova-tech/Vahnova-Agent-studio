import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Search, Plus, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AgentCard } from "@/components/vahnova/AgentCard";
import { useAgents } from "@/store/agents";
import type { LayoutContext } from "@/components/vahnova/AppLayout";

export default function Agents() {
  const ctx = useOutletContext<LayoutContext>();
  const { agents } = useAgents();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return agents.filter((a) => {
      const matchQ = a.name.toLowerCase().includes(query.toLowerCase()) || a.description.toLowerCase().includes(query.toLowerCase());
      const matchF = filter === "all" || a.status === filter;
      return matchQ && matchF;
    });
  }, [query, filter]);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Agents</h1>
          <p className="text-sm text-muted-foreground mt-1">{agents.length} agents · {agents.filter((a) => a.status === "active").length} active</p>
        </div>
        <Button onClick={ctx?.openCreate} className="gradient-violet text-white border-0 btn-glow gap-2">
          <Plus className="h-4 w-4" /> New Agent
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Search agents…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 h-9 bg-muted/30 border-border/50"
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[160px] h-9 bg-muted/30 border-border/50">
            <SlidersHorizontal className="h-3.5 w-3.5 mr-1" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="paused">Paused</SelectItem>
            <SelectItem value="error">Error</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border/60 p-12 text-center">
          <p className="text-sm text-muted-foreground">
            {agents.length === 0 ? "No agents yet. Create your first AI workflow from the prompt modal." : "No agents match your filters."}
          </p>
          {agents.length === 0 && (
            <Button onClick={ctx?.openCreate} className="mt-4 gradient-violet text-white border-0 btn-glow gap-2">
              <Plus className="h-4 w-4" /> Create Agent
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {filtered.map((agent, i) => <AgentCard key={agent.id} agent={agent} index={i} />)}
        </div>
      )}
    </div>
  );
}
