"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { looksLikeSpam } from "@/lib/rate-limit";
import type { UserRoleDB } from "@/lib/database.types";

export type AuthState = { error?: string } | undefined;

/**
 * Sign in with email + password (Supabase Auth).
 */
export async function signIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const redirectTo = String(formData.get("redirect") ?? "/dashboard");

  const supabase = createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) return { error: error.message };

  // Route admins to the admin panel.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  let dest = redirectTo;
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();
    if (profile?.role === "admin") dest = "/admin";
  }

  revalidatePath("/", "layout");
  redirect(dest);
}

/**
 * Sign up a new user. The `handle_new_user` trigger creates the
 * matching `profiles` row automatically from the metadata below.
 */
export async function signUp(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const fullName = String(formData.get("fullName") ?? "").trim();
  const role = (String(formData.get("role") ?? "importer") || "importer") as UserRoleDB;

  if (looksLikeSpam({ email, name: fullName })) {
    return { error: "Signup flagged as spam. Please contact support." };
  }

  const supabase = createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName, role },
    },
  });

  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

/**
 * Sign out and clear the session.
 */
export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}
