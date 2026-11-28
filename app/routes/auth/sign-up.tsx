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

const SignUpPage = () => {
  // ==============================
  // If user is already logged in, redirect to home
  // This logic is being repeated in SignIn and SignUp..
  // maybe we can create a wrapper component for these pages
  // just like the routes/auth-protected-layout.tsx? up to you.
  // ==============================
  const { session } = useSession();
  const [status, setStatus] = useState("");
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });

  if (session) return <Navigate to="/" />;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Creating account...");
    const { error } = await supabase.auth.signUp({
      email: formValues.email,
      password: formValues.password,
    });
    if (error) {
      alert(error.message);
    }
    setStatus("");
  };

  return (
    <main className="center-page">
      <Link className="back-link" to="/">
        <ArrowLeftIcon /> Home
      </Link>
      <form className="panel auth-card" onSubmit={handleSubmit}>
        <Logo size={40} />
        <h1 className="panel-title">Sign Up</h1>
        <p className="form-note">
          Demo app, please don't use your real email or password
        </p>
        <div className="field">
          <label htmlFor="sign-up-email">Email</label>
          <input
            id="sign-up-email"
            name="email"
            onChange={handleInputChange}
            type="email"
            autoComplete="email"
            required
            placeholder="Email"
          />
        </div>
        <div className="field">
          <label htmlFor="sign-up-password">Password</label>
          <input
            id="sign-up-password"
            name="password"
            onChange={handleInputChange}
            type="password"
            autoComplete="new-password"
            required
            placeholder="Password"
          />
        </div>
        <button className="btn" type="submit">Create Account</button>
        <Link className="auth-link" to="/auth/sign-in">
          Already have an account? Sign In
        </Link>
        {status && <p className="form-status" aria-live="polite">{status}</p>}
      </form>
    </main>
  );
};

export default SignUpPage;
