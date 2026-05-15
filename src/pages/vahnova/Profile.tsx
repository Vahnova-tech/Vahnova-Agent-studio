import { Navigate } from "react-router-dom";
import { LogOut, Mail, UserRound } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { authStore, useAuth } from "@/store/auth";

export default function Profile() {
  const { session } = useAuth();

  if (!session) return <Navigate to="/login" replace />;

  const user = session.user;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
        <p className="text-sm text-muted-foreground mt-1">Your identity and workspace context.</p>
      </div>

      <div className="rounded-xl border border-border/50 bg-card/40 backdrop-blur-md p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-xl gradient-violet flex items-center justify-center text-lg font-semibold text-white">
              {user.avatarInitials}
            </div>
            <div>
              <h2 className="text-lg font-semibold">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.role} · {user.workspaceName}</p>
            </div>
          </div>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => {
              authStore.logout();
              toast.success("Signed out");
            }}
          >
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-6">
          <Info icon={<Mail className="h-4 w-4" />} label="Email" value={user.email} />
          <Info icon={<UserRound className="h-4 w-4" />} label="Workspace" value={user.workspaceName} />
        </div>
      </div>
    </div>
  );
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border/40 bg-background/40 p-3">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <span className="text-[10px] uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-sm font-medium mt-2">{value}</p>
    </div>
  );
}
