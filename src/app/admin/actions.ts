"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { TrackingStatusDB } from "@/lib/database.types";

export type AdminActionState =
  | { ok: true }
  | { ok: false; error: string }
  | undefined;

/**
 * Admin-only: advance the tracking status of a product request.
 * The `is_admin()` Supabase RLS policy enforces the role guard server-side.
 */
export async function updateRequestStatus(
  requestId: string,
  status: TrackingStatusDB,
): Promise<AdminActionState> {
  const supabase = createClient();

  // Double-check authorization in case RLS is disabled.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not authenticated." };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (profile?.role !== "admin") return { ok: false, error: "Forbidden." };

  const { error } = await supabase
    .from("product_requests")
    .update({ status })
    .eq("id", requestId);

  if (error) return { ok: false, error: error.message };

  revalidatePath("/admin");
  revalidatePath("/dashboard");
  return { ok: true };
}

/**
 * Admin-only: verify (or un-verify) a user profile.
 */
export async function setProfileVerification(
  profileId: string,
  isVerified: boolean,
): Promise<AdminActionState> {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not authenticated." };

  const { data: me } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (me?.role !== "admin") return { ok: false, error: "Forbidden." };

  const { error } = await supabase
    .from("profiles")
    .update({ is_verified: isVerified })
    .eq("id", profileId);

  if (error) return { ok: false, error: error.message };

  revalidatePath("/admin");
  return { ok: true };
}
