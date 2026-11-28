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
    setStatus("Logging in...");
    const { error } = await supabase.auth.signInWithPassword({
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
        <h1 className="panel-title">Sign In</h1>
        <div className="field">
          <label htmlFor="sign-in-email">Email</label>
          <input
            id="sign-in-email"
            name="email"
            onChange={handleInputChange}
            type="email"
            autoComplete="email"
            required
            placeholder="Email"
          />
        </div>
        <div className="field">
          <label htmlFor="sign-in-password">Password</label>
          <input
            id="sign-in-password"
            name="password"
            onChange={handleInputChange}
            type="password"
            autoComplete="current-password"
            required
            placeholder="Password"
          />
        </div>
        <button className="btn" type="submit">Login</button>
        <Link className="auth-link" to="/auth/sign-up">
          Don't have an account? Sign Up
        </Link>
        {status && <p className="form-status" aria-live="polite">{status}</p>}
      </form>
    </main>
  );
};

export default SignInPage;
