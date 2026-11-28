import { useState } from "react";
import { Link, Navigate } from "react-router";
import { useSession } from "../../context/SessionContext";
import supabase from "../../supabase";
import { seo } from "../../seo";
import { ArrowLeftIcon, Logo } from "../../components/icons";
import type { Route } from "./+types/sign-up";

export const meta: Route.MetaFunction = () =>
  seo({
    title: "Sign Up | React Supabase Auth Template",
    description:
      "Create a test account in the React Supabase Auth Template demo to see Supabase email sign-up and protected routes working in React.",
    path: "/auth/sign-up",
    // Thin utility page: keep it out of search results, follow its links.
    noindex: true,
  });

type Result = { kind: "error" | "info"; text: string } | null;

const SignUpPage = () => {
  // ==============================
  // If user is already logged in, redirect to home
  // This logic is being repeated in SignIn and SignUp..
  // maybe we can create a wrapper component for these pages
  // just like the routes/auth-protected-layout.tsx? up to you.
  // ==============================
  const { session } = useSession();
  const [isPending, setIsPending] = useState(false);
  const [result, setResult] = useState<Result>(null);

  if (session) return <Navigate to="/" replace />;

  // Inputs are uncontrolled: values are read once on submit, so typing
  // does not re-render the form.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setResult(null);
    setIsPending(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
      if (error) {
        setResult({
          kind: "error",
          text: `${error.message.replace(/\.?$/, ".")} Check your email and password, then try again.`,
        });
      } else if (!data.session) {
        // Projects with email confirmation on return no session until the
        // user clicks the link Supabase emails them.
        setResult({
          kind: "info",
          text: "Check your inbox and open the confirmation link, then sign in.",
        });
      }
    } catch {
      // No automatic retry: the account may have been created before the
      // request failed.
      setResult({
        kind: "error",
        text: "Couldn’t reach the sign-up service. Check your connection, then try again.",
      });
    } finally {
      setIsPending(false);
    }
  };

  // Editing clears a stale error but keeps the email-confirmation notice.
  const clearError = () =>
    setResult((prev) => (prev?.kind === "error" ? null : prev));

  return (
    <main className="center-page">
      <Link className="back-link" to="/" prefetch="intent">
        <ArrowLeftIcon /> Home
      </Link>
      <form className="panel auth-card" onSubmit={handleSubmit}>
        <Logo size={40} />
        <h1 className="panel-title">Sign Up</h1>
        <p className="form-note">
          Demo app, please don’t use your real email or password
        </p>
        <div className="field">
          <label htmlFor="sign-up-email">Email</label>
          <input
            id="sign-up-email"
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
          <label htmlFor="sign-up-password">Password</label>
          <input
            id="sign-up-password"
            name="password"
            onChange={clearError}
            type="password"
            autoComplete="new-password"
            required
            placeholder="Choose a password…"
          />
        </div>
        <div className="form-status" aria-live="polite">
          {result ? (
            <p className={result.kind === "error" ? "form-error" : "form-info"}>
              {result.text}
            </p>
          ) : null}
        </div>
        <button className="btn" type="submit" disabled={isPending}>
          {isPending ? "Creating Account…" : "Create Account"}
        </button>
        <Link className="auth-link" to="/auth/sign-in" prefetch="intent">
          Already have an account? Sign In
        </Link>
      </form>
    </main>
  );
};

export default SignUpPage;
