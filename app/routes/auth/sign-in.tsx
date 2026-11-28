import { useState } from "react";
import { Link, Navigate } from "react-router";
import { useSession } from "../../context/SessionContext";
import supabase from "../../supabase";
import { seo } from "../../seo";
import { ArrowLeftIcon, Logo } from "../../components/icons";
import type { Route } from "./+types/sign-in";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Sign In | React Supabase Auth Template",
    description:
      "Sign in to the React Supabase Auth Template demo with email and password to try protected routes and the useSession hook.",
    path: "/auth/sign-in",
    // Thin utility page: keep it out of search results, follow its links.
    noindex: true,
  });

const SignInPage = () => {
  // ==============================
  // If user is already logged in, redirect to home
  // This logic is being repeated in SignIn and SignUp..
  // maybe we can create a wrapper component for these pages
  // just like the routes/auth-protected-layout.tsx? up to you.
  // ==============================
  const { session } = useSession();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");

  if (session) return <Navigate to="/" replace />;

  // Inputs are uncontrolled: values are read once on submit, so typing
  // does not re-render the form.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setError("");
    setIsPending(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
      if (error) {
        setError(
          `${error.message.replace(/\.?$/, ".")} Check your email and password, then try again.`
        );
      }
    } catch {
      setError("Couldn’t reach the sign-in service. Check your connection, then try again.");
    } finally {
      setIsPending(false);
    }
  };

  // A stale error no longer applies once the user edits their credentials.
  const clearError = () => setError("");

  return (
    <main className="center-page">
      <Link className="back-link" to="/" prefetch="intent">
        <ArrowLeftIcon /> Home
      </Link>
      <form className="panel auth-card" onSubmit={handleSubmit}>
        <Logo size={40} />
        <h1 className="panel-title">Sign In</h1>
        <div className="field">
          <label htmlFor="sign-in-email">Email</label>
          <input
            id="sign-in-email"
            name="email"
            onChange={clearError}
            type="email"
            autoComplete="email"
            spellCheck={false}
            required
            placeholder="you@example.com…"
          />
        </div>
        <div className="field">
          <label htmlFor="sign-in-password">Password</label>
          <input
            id="sign-in-password"
            name="password"
            onChange={clearError}
            type="password"
            autoComplete="current-password"
            required
            placeholder="Your password…"
          />
        </div>
        <div className="form-status" aria-live="polite">
          {error ? <p className="form-error">{error}</p> : null}
        </div>
        <button className="btn" type="submit" disabled={isPending}>
          {isPending ? "Signing In…" : "Sign In"}
        </button>
        <Link className="auth-link" to="/auth/sign-up" prefetch="intent">
          Don’t have an account? Sign Up
        </Link>
      </form>
    </main>
  );
};

export default SignInPage;
