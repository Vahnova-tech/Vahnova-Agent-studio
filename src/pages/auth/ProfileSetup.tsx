import { FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Loader2, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { authStore, useAuth } from "@/store/auth";
import { createLocalProfile, saveProfile } from "@/lib/auth";

export default function ProfileSetup() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState(session?.user.name ?? "");
  const [workspaceName, setWorkspaceName] = useState(session?.user.workspaceName === "Vahnova Workspace" ? "" : session?.user.workspaceName ?? "");
  const [role, setRole] = useState(session?.user.role ?? "Founder");

  if (!session) return <Navigate to="/login" replace />;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !workspaceName.trim()) return;

    setSaving(true);
    const input = {
      email: session.user.email,
      name: name.trim(),
      workspaceName: workspaceName.trim(),
      role,
    };

    try {
      const user = await saveProfile(input);
      authStore.updateProfile(user);
      toast.success("Profile created", { description: `${user.workspaceName} is ready.` });
    } catch (error) {
      const user = createLocalProfile(input);
      authStore.updateProfile(user);
      toast.warning("Profile saved locally", {
        description: error instanceof Error ? error.message : "Backend profile sync is unavailable.",
      });
    } finally {
      setSaving(false);
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground grid place-items-center px-4">
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-40" />
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-lg rounded-xl border border-border/50 bg-card/50 backdrop-blur-xl p-6 shadow-2xl"
      >
        <div className="mb-6">
          <div className="h-10 w-10 rounded-lg gradient-violet flex items-center justify-center mb-4">
            <UserRound className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Create your profile</h1>
          <p className="text-sm text-muted-foreground mt-1">Tell Vahnova who is running this agent workspace.</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Full name</Label>
            <Input value={name} onChange={(event) => setName(event.target.value)} className="bg-muted/30" required />
          </div>
          <div className="space-y-2">
            <Label>Workspace name</Label>
            <Input
              value={workspaceName}
              onChange={(event) => setWorkspaceName(event.target.value)}
              placeholder="Acme Agent Studio"
              className="bg-muted/30"
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Role</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger className="bg-muted/30"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Founder">Founder</SelectItem>
                <SelectItem value="Operator">Operator</SelectItem>
                <SelectItem value="Engineer">Engineer</SelectItem>
                <SelectItem value="Analyst">Analyst</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button type="submit" disabled={saving || !name.trim() || !workspaceName.trim()} className="w-full mt-6 gradient-violet text-white border-0 btn-glow gap-2">
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          Finish setup
        </Button>
      </motion.form>
    </div>
  );
}
