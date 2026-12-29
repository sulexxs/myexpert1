"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../lib/supabase/client";

type AuthFormProps = { mode: "login" | "register" };

function getRequestedPath() {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") ? next : null;
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setErrorMessage("");
    if (isRegister && password !== confirmPassword) {
      setErrorMessage("The passwords do not match. Please check both fields.");
      return;
    }
    setBusy(true);

    try {
      const supabase = createClient();
      if (isRegister) {
        const next = getRequestedPath() ?? "/apply";
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: fullName.trim() },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
          },
        });

        if (error) throw error;

        if (data.session && data.user) {
          const { error: profileError } = await supabase.from("profiles").upsert({
            id: data.user.id,
            full_name: fullName.trim(),
          });
          if (profileError) throw profileError;
          router.replace(next);
          router.refresh();
          return;
        }

        setMessage("Check your email for a confirmation link. After confirming, you can sign in to continue your application.");
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        if (!data.user) throw new Error("We couldn’t confirm the signed-in account. Please try again.");
        let destination = getRequestedPath();
        if (!destination) {
          try {
            const { data: grants, error: grantsError } = await supabase.from("user_role_grants").select("role").eq("user_id", data.user.id);
            if (grantsError) throw grantsError;
            const roles = (grants ?? []).map((grant) => grant.role as string);
            destination = roles.includes("admin") || roles.includes("super_admin") ? "/admin" : roles.includes("tutor") ? "/tutor/assignments" : "/apply";
          } catch {
            destination = "/apply";
          }
        }
        router.replace(destination ?? "/apply");
        router.refresh();
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "We couldn’t complete that request. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {isRegister && (
        <label className="auth-field">
          <span>Full name</span>
          <input
            autoComplete="name"
            maxLength={120}
            onChange={(event) => setFullName(event.target.value)}
            required
            value={fullName}
          />
        </label>
      )}
      <label className="auth-field">
        <span>Email address</span>
        <input
          autoComplete="email"
          onChange={(event) => setEmail(event.target.value)}
          required
          type="email"
          value={email}
        />
      </label>
      <label className="auth-field">
        <span>Password</span>
        <span className="password-input-wrap">
          <input
            autoComplete={isRegister ? "new-password" : "current-password"}
            minLength={8}
            onChange={(event) => setPassword(event.target.value)}
            required
            type={showPassword ? "text" : "password"}
            value={password}
          />
          <button
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="password-visibility"
            onClick={() => setShowPassword((visible) => !visible)}
            type="button"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </span>
      </label>
      {isRegister && (
        <label className="auth-field">
          <span>Confirm password</span>
          <span className="password-input-wrap">
            <input
              autoComplete="new-password"
              minLength={8}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
            />
            <button
              aria-label={showConfirmPassword ? "Hide confirmed password" : "Show confirmed password"}
              aria-pressed={showConfirmPassword}
              className="password-visibility"
              onClick={() => setShowConfirmPassword((visible) => !visible)}
              type="button"
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </span>
        </label>
      )}
      {errorMessage && <p className="auth-message auth-error" role="alert">{errorMessage}</p>}
      {message && <p className="auth-message auth-success" role="status">{message}</p>}
      <button className="button button-gold auth-submit" disabled={busy} type="submit">
        {busy ? "Please wait…" : isRegister ? "Create applicant account" : "Log in"}
      </button>
      <p className="auth-switch">
        {isRegister ? "Already have an account? " : "New to MyExpert? "}
        <Link href={isRegister ? "/login?next=%2Fapply" : "/register?next=%2Fapply"}>
          {isRegister ? "Log in" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}
