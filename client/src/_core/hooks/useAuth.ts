import { supabase } from "@/lib/supabase";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { useCallback, useEffect, useState } from "react";

const publicAppUrl = import.meta.env.VITE_APP_PUBLIC_URL || "https://3000-ilig1jnmev3tix9azm4f3-efa957a0.us5.manus.computer";

export type AppUser = {
  id: string;
  email: string;
  name: string;
  role: "buyer" | "owner" | "admin";
};

type UseAuthOptions = {
  redirectOnUnauthenticated?: boolean;
  redirectPath?: string;
};

async function profileFor(user: SupabaseUser): Promise<AppUser> {
  const { data } = await supabase
    .from("profiles")
    .select("id,email,display_name,role")
    .eq("id", user.id)
    .maybeSingle();

  return {
    id: user.id,
    email: data?.email ?? user.email ?? "",
    name: data?.display_name ?? user.user_metadata?.display_name ?? user.email?.split("@")[0] ?? "Usuario",
    role: data?.role === "owner" ? "owner" : data?.role === "admin" ? "admin" : "buyer",
  };
}

export function useAuth(options?: UseAuthOptions) {
  const { redirectOnUnauthenticated = false, redirectPath } = options ?? {};
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const syncSession = useCallback(async (sessionUser: SupabaseUser | null) => {
    if (!sessionUser) {
      setUser(null);
      return;
    }
    try {
      setUser(await profileFor(sessionUser));
      setError(null);
    } catch (reason) {
      setError(reason instanceof Error ? reason : new Error("No se pudo cargar el perfil."));
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    void supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!mounted) return;
      if (sessionError) setError(sessionError);
      void syncSession(data.session?.user ?? null).finally(() => mounted && setLoading(false));
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      void syncSession(session?.user ?? null).finally(() => mounted && setLoading(false));
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [syncSession]);

  const signIn = useCallback(async (email: string, password: string) => {
    setError(null);
    const result = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (result.error) throw result.error;
    await syncSession(result.data.user);
    return result.data.user;
  }, [syncSession]);

  const signUp = useCallback(async (email: string, password: string, displayName: string) => {
    setError(null);
    const result = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { display_name: displayName.trim() || "Willi" },
        emailRedirectTo: `${publicAppUrl}/admin`,
      },
    });
    if (result.error) throw result.error;
    if (result.data.user) await syncSession(result.data.session?.user ?? null);
    return result;
  }, [syncSession]);

  const resetPassword = useCallback(async (email: string) => {
    setError(null);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${publicAppUrl}/admin`,
    });
    if (resetError) throw resetError;
  }, []);

  const logout = useCallback(async () => {
    const { error: logoutError } = await supabase.auth.signOut();
    if (logoutError) throw logoutError;
    setUser(null);
  }, []);

  useEffect(() => {
    if (!redirectOnUnauthenticated || loading || user) return;
    if (redirectPath && window.location.pathname === redirectPath) return;
    if (redirectPath) window.location.href = redirectPath;
  }, [loading, redirectOnUnauthenticated, redirectPath, user]);

  return {
    user,
    loading,
    error,
    isAuthenticated: Boolean(user),
    refresh: async () => {
      const { data } = await supabase.auth.getUser();
      await syncSession(data.user ?? null);
    },
    signIn,
    signUp,
    resetPassword,
    logout,
  };
}
