import { useState } from "react";
import { Eye, EyeOff, Copy, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/store/auth";
import { toast } from "sonner";

export default function Settings() {
  const { session } = useAuth();
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  const apiKey = "vh_live_8x7jK29nQ4mP3sR1vY6tZ";

  const copy = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage {session?.user.workspaceName ?? "workspace"}, API keys and preferences.</p>
      </div>

      <Section title="Workspace Profile" description="Current signed-in workspace context.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          <ProfileField label="Name" value={session?.user.name ?? "Not set"} />
          <ProfileField label="Email" value={session?.user.email ?? "Not set"} />
          <ProfileField label="Role" value={session?.user.role ?? "Not set"} />
        </div>
      </Section>

      <Section title="API Keys" description="Use these credentials to call the Vahnova API.">
        <div className="space-y-2">
          <Label className="text-xs">Production key</Label>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Input
                readOnly
                value={show ? apiKey : "•".repeat(apiKey.length)}
                className="font-mono text-xs pr-20 bg-muted/30"
              />
              <div className="absolute right-1 top-1/2 -translate-y-1/2 flex">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setShow(!show)}>
                  {show ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={copy}>
                  {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
                </Button>
              </div>
            </div>
            <Button variant="outline" size="sm">Rotate</Button>
          </div>
        </div>
      </Section>

      <Section title="Model Provider" description="Configure the LLM provider used by your agents.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label className="text-xs">Provider</Label>
            <Select defaultValue="openai">
              <SelectTrigger className="bg-muted/30"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="openai">OpenAI</SelectItem>
                <SelectItem value="openrouter">OpenRouter</SelectItem>
                <SelectItem value="anthropic">Anthropic</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Default model</Label>
            <Select defaultValue="gpt-4o-mini">
              <SelectTrigger className="bg-muted/30"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="gpt-4o-mini">gpt-4o-mini</SelectItem>
                <SelectItem value="gpt-4o">gpt-4o</SelectItem>
                <SelectItem value="claude-3-5-sonnet">claude-3.5-sonnet</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label className="text-xs">Provider API key</Label>
            <Input type="password" placeholder="sk-…" className="font-mono text-xs bg-muted/30" />
          </div>
        </div>
      </Section>

      <Section title="Notifications" description="Choose how Vahnova notifies you.">
        <div className="space-y-3">
          <Toggle label="Email digest" description="Daily summary at 09:00 UTC" defaultChecked />
          <Toggle label="Slack alerts" description="Critical errors and recoveries" defaultChecked />
          <Toggle label="SMS for incidents" description="Page on-call when an agent fails 3+ times" />
        </div>
      </Section>

      <Section title="Appearance" description="Theme and density.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label className="text-xs">Theme</Label>
            <Select defaultValue="dark">
              <SelectTrigger className="bg-muted/30"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
                <SelectItem value="light">Light</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Density</Label>
            <Select defaultValue="comfortable">
              <SelectTrigger className="bg-muted/30"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="comfortable">Comfortable</SelectItem>
                <SelectItem value="compact">Compact</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Section>

      <div className="flex justify-end">
        <Button onClick={() => toast.success("Settings saved")} className="gradient-violet text-white border-0 btn-glow">Save changes</Button>
      </div>
    </div>
  );
}

function Section({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-md p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
      {children}
    </div>
  );
}

function Toggle({ label, description, defaultChecked }: { label: string; description: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-md border border-border/40 bg-background/40 p-3">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-[11px] text-muted-foreground">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-border/40 bg-background/40 p-3">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 font-medium truncate">{value}</p>
    </div>
  );
}
