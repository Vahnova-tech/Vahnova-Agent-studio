import { apiFetch } from "@/lib/api";
import type { UserProfile } from "@/types/vahnova";

interface ApiUser {
  id: string;
  email: string;
  name: string;
  workspace_name: string;
  role: string;
  avatar_initials: string;
  created_at: string;
  updated_at: string;
}

export interface ProfileInput {
  email: string;
  name: string;
  workspaceName: string;
  role: string;
}

function toUserProfile(user: ApiUser): UserProfile {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    workspaceName: user.workspace_name,
    role: user.role,
    avatarInitials: user.avatar_initials,
    createdAt: user.created_at,
    updatedAt: user.updated_at,
  };
}

export function createLocalProfile(input: ProfileInput): UserProfile {
  const parts = input.name.trim().split(/\s+/).filter(Boolean);
  const initials = (parts[0]?.[0] ?? "V") + (parts[1]?.[0] ?? parts[0]?.[1] ?? "N");
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    email: input.email.toLowerCase(),
    name: input.name,
    workspaceName: input.workspaceName,
    role: input.role,
    avatarInitials: initials.toUpperCase(),
    createdAt: now,
    updatedAt: now,
  };
}

export async function loginProfile(email: string, name?: string): Promise<UserProfile> {
  const user = await apiFetch<ApiUser>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, name }),
    retries: 1,
  });
  return toUserProfile(user);
}

export async function saveProfile(input: ProfileInput): Promise<UserProfile> {
  const user = await apiFetch<ApiUser>("/auth/profile", {
    method: "PUT",
    body: JSON.stringify({
      email: input.email,
      name: input.name,
      workspace_name: input.workspaceName,
      role: input.role,
    }),
    retries: 1,
  });
  return toUserProfile(user);
}
