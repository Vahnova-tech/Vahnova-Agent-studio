import { FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Loader2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authStore } from "@/store/auth";
import { createLocalProfile, loginProfile } from "@/lib/auth";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const from = (location.state as { from?: string } | null)?.from ?? "/";

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    try {
      const user = await loginProfile(email.trim(), name.trim() || undefined);
      const profileComplete = Boolean(user.name && user.workspaceName && user.workspaceName !== "Vahnova Workspace");
      authStore.login(user, profileComplete);
      toast.success("Welcome back", { description: profileComplete ? user.workspaceName : "Finish your profile to continue." });
      navigate(profileComplete ? from : "/profile/setup", { replace: true });
    } catch (error) {
      const fallback = createLocalProfile({
        email: email.trim(),
        name: name.trim() || email.split("@")[0].replace(/[._-]+/g, " "),
        workspaceName: "Vahnova Workspace",
        role: "Founder",
      });
      authStore.login(fallback, false);
      toast.warning("Using local session", {
        description: error instanceof Error ? error.message : "Backend login is unavailable.",
      });
      navigate("/profile/setup", { replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground grid place-items-center px-4">
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-40" />
      <motion.form
        onSubmit={submit}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md rounded-xl border border-border/50 bg-card/50 backdrop-blur-xl p-6 shadow-2xl"
      >
        <div className="mb-6">
          <div className="h-10 w-10 rounded-lg gradient-violet flex items-center justify-center mb-4">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Sign in to Vahnova</h1>
          <p className="text-sm text-muted-foreground mt-1">Create a workspace profile and start building agents.</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@company.com"
              className="bg-muted/30"
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Name</Label>
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Avery Stone"
              className="bg-muted/30"
            />
          </div>
        </div>

        <Button type="submit" disabled={loading || !email.trim()} className="w-full mt-6 gradient-violet text-white border-0 btn-glow gap-2">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
          Continue
        </Button>
      </motion.form>
    </div>
  );
}
