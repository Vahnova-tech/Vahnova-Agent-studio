import { useSyncExternalStore } from "react";
import type { AuthSession, UserProfile } from "@/types/vahnova";

const STORAGE_KEY = "vahnova.auth.v1";

interface AuthSnapshot {
  session: AuthSession | null;
}

type Listener = () => void;

function readSession(): AuthSession | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

let snapshot: AuthSnapshot = {
  session: readSession(),
};

const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((listener) => listener());
}

function persist(session: AuthSession | null) {
  if (typeof window === "undefined") return;

  if (session) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } else {
    window.localStorage.removeItem(STORAGE_KEY);
  }
}

function setSession(session: AuthSession | null) {
  snapshot = { session };
  persist(session);
  emit();
}

export const authStore = {
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return snapshot;
  },
  getServerSnapshot() {
    return { session: null };
  },
  login(user: UserProfile, profileComplete = false) {
    setSession({ user, profileComplete });
  },
  updateProfile(user: UserProfile) {
    setSession({ user, profileComplete: true });
  },
  logout() {
    setSession(null);
  },
};

export function useAuth() {
  return useSyncExternalStore(
    authStore.subscribe,
    authStore.getSnapshot,
    authStore.getServerSnapshot,
  );
}
