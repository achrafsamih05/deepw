// ============================================================
// MCG Global — DB Row → UI Type Mappers
// ----------------------------------------------------------------
// The visual cards (SupplierCard, DriverCard, WarehouseCard) were
// designed against rich mock objects (logos, photos, ratings, etc).
// These helpers translate plain Supabase rows into those shapes so
// the existing UI keeps working without any prop changes.
// ============================================================

import type {
  Supplier,
  Driver,
  Warehouse,
  ProductRequest,
  ProductCategory,
  TrackingStageKey,
  VerificationStatus,
} from "./types";
import { avatarUrl } from "./utils";
import { WHATSAPP_DEFAULT } from "./constants";

// ----------------------------------------------------------------
// Shared row shapes (rows returned from `queries.ts`)
// ----------------------------------------------------------------

export type SupplierRow = {
  id: string;
  company_name: string;
  specialization: string | null;
  country: string | null;
  city: string | null;
  years_of_experience: number | null;
  description: string | null;
  whatsapp_number: string | null;
  cover_image_url: string | null;
  rating: number | null;
  profile?: {
    full_name: string | null;
    avatar_url: string | null;
    is_verified: boolean;
  } | null;
};

export type DriverRow = {
  id: string;
  vehicle_type: "Truck" | "Van" | "Car" | "Motorcycle";
  city: string | null;
  is_available: boolean;
  rating: number | null;
  profile?: {
    full_name: string | null;
    avatar_url: string | null;
    phone_number: string | null;
  } | null;
};

export type WarehouseRow = {
  id: string;
  owner_id: string;
  name: string;
  city: string | null;
  total_space_sqm: number | null;
  price_per_sqm: number | null;
  image_url: string | null;
  is_available: boolean;
};

export type ProductRequestRow = {
  id: string;
  importer_id: string;
  product_name: string;
  category: string | null;
  quantity: string | null;
  budget: number | null;
  description: string | null;
  image_url: string | null;
  status:
    | "request_received"
    | "supplier_found"
    | "negotiation"
    | "production"
    | "shipping"
    | "arrived"
    | "delivered";
  created_at: string;
  assigned_supplier_id?: string | null;
  importer?: { full_name: string | null } | null;
};

const FALLBACK_COVER =
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=70";

// ----------------------------------------------------------------
// Supplier
// ----------------------------------------------------------------
export function mapSupplier(row: SupplierRow): Supplier {
  const verified = row.profile?.is_verified ?? false;
  return {
    id: row.id,
    companyName: row.company_name,
    logo: row.profile?.avatar_url || avatarUrl(row.company_name),
    coverImage: row.cover_image_url || FALLBACK_COVER,
    specialization: (row.specialization as ProductCategory) || "General Products",
    country: row.country ?? "—",
    city: row.city ?? "—",
    rating: Number(row.rating ?? 0),
    reviewsCount: 0,
    yearsOfExperience: row.years_of_experience ?? 0,
    verified,
    status: (verified ? "verified" : "pending") as VerificationStatus,
    description: row.description ?? "",
    certificates: [],
    whatsapp: row.whatsapp_number || WHATSAPP_DEFAULT,
    products: [],
  };
}

// ----------------------------------------------------------------
// Driver
// ----------------------------------------------------------------
export function mapDriver(row: DriverRow): Driver {
  const name = row.profile?.full_name || "Driver";
  return {
    id: row.id,
    name,
    avatar: row.profile?.avatar_url || avatarUrl(name),
    vehicleType: row.vehicle_type,
    city: row.city ?? "—",
    phone: row.profile?.phone_number || WHATSAPP_DEFAULT,
    available: row.is_available,
    rating: Number(row.rating ?? 0),
    status: "verified",
  };
}

// ----------------------------------------------------------------
// Warehouse
// ----------------------------------------------------------------
export function mapWarehouse(row: WarehouseRow): Warehouse {
  return {
    id: row.id,
    name: row.name,
    photos: [row.image_url || FALLBACK_COVER],
    city: row.city ?? "—",
    availableSpace: row.total_space_sqm ?? 0,
    pricePerSqm: Number(row.price_per_sqm ?? 0),
    available: row.is_available,
    contact: WHATSAPP_DEFAULT,
    status: "verified",
  };
}

// ----------------------------------------------------------------
// Product request
// ----------------------------------------------------------------
export function mapRequest(row: ProductRequestRow): ProductRequest {
  return {
    id: row.id,
    productName: row.product_name,
    category: (row.category as ProductCategory) || "General Products",
    quantity: row.quantity ?? "",
    budget: Number(row.budget ?? 0),
    description: row.description ?? "",
    imageName: row.image_url ?? undefined,
    importerName: row.importer?.full_name ?? "—",
    createdAt: row.created_at,
    currentStage: row.status as TrackingStageKey,
    assignedSupplierId: row.assigned_supplier_id ?? undefined,
  };
}
