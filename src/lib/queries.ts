import { createClient } from "@/lib/supabase/server";

export interface SupplierFilters {
  city?: string;
  specialization?: string;
}

export async function getSuppliers(filters: SupplierFilters = {}) {
  const supabase = createClient();
  let query = supabase
    .from("suppliers")
    .select("*, profile:profiles(full_name, avatar_url, is_verified)")
    .order("rating", { ascending: false });

  if (filters.city) query = query.eq("city", filters.city);
  if (filters.specialization) query = query.eq("specialization", filters.specialization);

  const { data, error } = await query;
  if (error) return [];
  return data ?? [];
}

export async function getSupplierById(id: string) {
  const supabase = createClient();
  const { data } = await supabase
    .from("suppliers")
    .select("*, profile:profiles(full_name, avatar_url, is_verified)")
    .eq("id", id)
    .single();
  return data;
}

export async function getDrivers(filters: { city?: string } = {}) {
  const supabase = createClient();
  let query = supabase
    .from("drivers")
    .select("*, profile:profiles(full_name, avatar_url, phone_number)")
    .order("rating", { ascending: false });
  if (filters.city) query = query.eq("city", filters.city);
  const { data } = await query;
  return data ?? [];
}

export async function getWarehouses(filters: { city?: string } = {}) {
  const supabase = createClient();
  let query = supabase
    .from("warehouses")
    .select("*")
    .order("created_at", { ascending: false });
  if (filters.city) query = query.eq("city", filters.city);
  const { data } = await query;
  return data ?? [];
}

/** Current authenticated user's profile (or null). */
export async function getCurrentProfile() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();
  return data;
}

/** Product requests for the logged-in importer. */
export async function getMyRequests() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];
  const { data } = await supabase
    .from("product_requests")
    .select("*")
    .eq("importer_id", user.id)
    .order("created_at", { ascending: false });
  return data ?? [];
}

/** All product requests (admin only via RLS). */
export async function getAllRequests() {
  const supabase = createClient();
  const { data } = await supabase
    .from("product_requests")
    .select("*, importer:profiles!product_requests_importer_id_fkey(full_name)")
    .order("created_at", { ascending: false });
  return data ?? [];
}

/** All profiles (admin only via RLS). */
export async function getAllProfiles() {
  const supabase = createClient();
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });
  return data ?? [];
}
