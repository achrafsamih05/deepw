"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { looksLikeSpam } from "@/lib/rate-limit";
import type { TrackingStatusDB } from "@/lib/database.types";

export type RequestState =
  | { success: true; id: string }
  | { success: false; error: string }
  | undefined;

/**
 * Server Action: create a product request. Uploads an optional
 * image to the `product-images` Storage bucket, then inserts the
 * row tied to the authenticated importer.
 */
export async function createProductRequest(
  _prev: RequestState,
  formData: FormData,
): Promise<RequestState> {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { success: false, error: "You must be signed in to submit a request." };

  const productName = String(formData.get("productName") ?? "").trim();
  const category = String(formData.get("category") ?? "General Products");
  const quantity = String(formData.get("quantity") ?? "").trim();
  const budgetRaw = String(formData.get("budget") ?? "0");
  const description = String(formData.get("description") ?? "").trim();
  const image = formData.get("image") as File | null;

  if (!productName || !quantity) {
    return { success: false, error: "Product name and quantity are required." };
  }
  if (looksLikeSpam({ name: productName, message: description })) {
    return { success: false, error: "Request flagged as spam and rejected." };
  }

  // Optional image upload to Supabase Storage
  let imageUrl: string | null = null;
  if (image && image.size > 0) {
    const ext = image.name.split(".").pop() ?? "jpg";
    const path = `${user.id}/${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from("product-images")
      .upload(path, image, { cacheControl: "3600", upsert: false });
    if (!uploadError) {
      const { data } = supabase.storage.from("product-images").getPublicUrl(path);
      imageUrl = data.publicUrl;
    }
  }

  const budget = Number(budgetRaw.replace(/[^0-9.]/g, "")) || 0;

  const { data, error } = await supabase
    .from("product_requests")
    .insert({
      importer_id: user.id,
      product_name: productName,
      category,
      quantity,
      budget,
      description,
      image_url: imageUrl,
      status: "request_received" as TrackingStatusDB,
    })
    .select("id")
    .single();

  if (error) return { success: false, error: error.message };

  revalidatePath("/dashboard");
  revalidatePath("/admin");
  return { success: true, id: data.id };
}
