import { useEffect, useState } from "react";
import supabase from "../supabase";
import type { Session } from "@supabase/supabase-js";
import { SessionContext } from "./SessionContext";

type Props = { children: React.ReactNode };
export const SessionProvider = ({ children }: Props) => {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const authStateListener = supabase.auth.onAuthStateChange(
      (_, session) => {
        setSession(session);
        setIsLoading(false);
      }
    );

    return () => {
      authStateListener.data.subscription.unsubscribe();
    };
  }, []);

  // Children render immediately so public pages can be pre-rendered with
  // their full content; session-dependent UI checks `isLoading` itself.
  return (
    <SessionContext value={{ session, isLoading }}>{children}</SessionContext>
  );
};
