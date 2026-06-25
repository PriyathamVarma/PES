"use client";

import { useAuth } from "./useAuth";

export interface UserProfile {
  userId: string | null;
  name: string;
  email: string | null;
  role: string;
  loading: boolean;
  isAuthenticated: boolean;
}

export function useUser(): UserProfile {
  const { user, loading } = useAuth();

  return {
    userId: user?.id ?? null,
    name:
      user?.user_metadata?.full_name ??
      user?.user_metadata?.name ??
      user?.email?.split("@")[0] ??
      "Admin",
    email: user?.email ?? null,
    role: user?.user_metadata?.role ?? "SUPER_ADMIN",
    loading,
    isAuthenticated: !!user,
  };
}
