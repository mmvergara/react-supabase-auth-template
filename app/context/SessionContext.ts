import { createContext, useContext } from "react";
import type { Session } from "@supabase/supabase-js";

export const SessionContext = createContext<{
  session: Session | null;
  // True until Supabase reports the initial auth state. Pages render their
  // public content right away and only wait on this for session-specific UI.
  isLoading: boolean;
}>({
  session: null,
  isLoading: true,
});

export const useSession = () => {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
};
