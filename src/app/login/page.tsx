"use client";

import { Suspense, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Globe, Mail, Lock, User as UserIcon, Loader2, ShieldAlert } from "lucide-react";
import { signIn, signUp, type AuthState } from "@/app/auth/actions";

const initial: AuthState = undefined;

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginShell />}>
      <LoginInner />
    </Suspense>
  );
}

function LoginShell() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="card w-full max-w-md p-8 text-center text-sm text-gray-500">
        Loading…
      </div>
    </main>
  );
}

function LoginInner() {
  const params = useSearchParams();
  const reason = params.get("reason");
  const redirect = params.get("redirect") || "/dashboard";

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [signInState, signInAction] = useFormState(signIn, initial);
  const [signUpState, signUpAction] = useFormState(signUp, initial);

  const error = mode === "signin" ? signInState?.error : signUpState?.error;

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-10">
      <div className="card w-full max-w-md p-8">
        <Link href="/" className="mb-6 flex items-center justify-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
            <Globe className="h-6 w-6" />
          </span>
          <span className="text-xl font-bold text-primary">
            MCG <span className="text-accent">Global</span>
          </span>
        </Link>

        {/* Tab toggle */}
        <div className="mb-6 inline-flex w-full rounded-lg bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => setMode("signin")}
            className={
              "flex-1 rounded-md py-2 text-sm font-medium transition " +
              (mode === "signin" ? "bg-white text-primary shadow" : "text-gray-500")
            }
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={
              "flex-1 rounded-md py-2 text-sm font-medium transition " +
              (mode === "signup" ? "bg-white text-primary shadow" : "text-gray-500")
            }
          >
            Sign Up
          </button>
        </div>

        <h1 className="text-center text-2xl font-bold text-primary">
          {mode === "signin" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mt-1 text-center text-sm text-gray-500">
          {mode === "signin"
            ? "Sign in to your account"
            : "Join MCG Global as an importer, supplier, driver or warehouse owner"}
        </p>

        {reason === "admin-only" && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-700">
            <ShieldAlert className="h-4 w-4" /> Admin access required to view that page.
          </div>
        )}

        {mode === "signin" ? (
          <form action={signInAction} className="mt-6 space-y-4">
            <input type="hidden" name="redirect" value={redirect} />
            <EmailField />
            <PasswordField />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <SubmitButton label="Sign In" />
          </form>
        ) : (
          <form action={signUpAction} className="mt-6 space-y-4">
            <div>
              <label className="label">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  name="fullName"
                  type="text"
                  required
                  className="input pl-9"
                  placeholder="Jane Doe"
                />
              </div>
            </div>
            <EmailField />
            <PasswordField />
            <div>
              <label className="label">Role</label>
              <select name="role" className="input" defaultValue="importer">
                <option value="importer">Importer</option>
                <option value="supplier">Supplier</option>
                <option value="driver">Driver</option>
                <option value="warehouse_owner">Warehouse Owner</option>
              </select>
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <SubmitButton label="Create Account" />
          </form>
        )}

        <div className="mt-6 rounded-lg bg-gray-50 p-4 text-xs text-gray-500">
          <p className="font-semibold text-primary">
            {mode === "signin" ? "Demo accounts (after seeding):" : "What happens next?"}
          </p>
          {mode === "signin" ? (
            <>
              <p>Importer — importer@mcg.global / demo123</p>
              <p>Admin — admin@mcg.global / admin123</p>
            </>
          ) : (
            <p>
              We&apos;ll create your profile automatically. You can complete your
              company / driver / warehouse details from your dashboard.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

function EmailField() {
  return (
    <div>
      <label className="label">Email</label>
      <div className="relative">
        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          name="email"
          type="email"
          required
          className="input pl-9"
          placeholder="you@example.com"
        />
      </div>
    </div>
  );
}

function PasswordField() {
  return (
    <div>
      <label className="label">Password</label>
      <div className="relative">
        <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          name="password"
          type="password"
          required
          minLength={6}
          className="input pl-9"
          placeholder="••••••••"
        />
      </div>
    </div>
  );
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn-primary w-full">
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : label}
    </button>
  );
}
