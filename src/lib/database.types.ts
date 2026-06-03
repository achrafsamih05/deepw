// ============================================================
// MCG Global — Supabase Database Types
// Mirrors supabase/schema.sql. Regenerate with the Supabase CLI:
//   supabase gen types typescript --project-id <ref> > src/lib/database.types.ts
// ============================================================

export type UserRoleDB =
  | "importer"
  | "supplier"
  | "driver"
  | "warehouse_owner"
  | "admin";

export type TrackingStatusDB =
  | "request_received"
  | "supplier_found"
  | "negotiation"
  | "production"
  | "shipping"
  | "arrived"
  | "delivered";

export type VehicleTypeDB = "Truck" | "Van" | "Car" | "Motorcycle";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          role: UserRoleDB;
          phone_number: string | null;
          avatar_url: string | null;
          is_verified: boolean;
          created_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          role?: UserRoleDB;
          phone_number?: string | null;
          avatar_url?: string | null;
          is_verified?: boolean;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      suppliers: {
        Row: {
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
          created_at: string;
        };
        Insert: {
          id: string;
          company_name: string;
          specialization?: string | null;
          country?: string | null;
          city?: string | null;
          years_of_experience?: number | null;
          description?: string | null;
          whatsapp_number?: string | null;
          cover_image_url?: string | null;
          rating?: number | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["suppliers"]["Insert"]>;
      };
      drivers: {
        Row: {
          id: string;
          vehicle_type: VehicleTypeDB;
          city: string | null;
          is_available: boolean;
          rating: number | null;
          created_at: string;
        };
        Insert: {
          id: string;
          vehicle_type?: VehicleTypeDB;
          city?: string | null;
          is_available?: boolean;
          rating?: number | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["drivers"]["Insert"]>;
      };
      warehouses: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          city: string | null;
          total_space_sqm: number | null;
          price_per_sqm: number | null;
          image_url: string | null;
          is_available: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          name: string;
          city?: string | null;
          total_space_sqm?: number | null;
          price_per_sqm?: number | null;
          image_url?: string | null;
          is_available?: boolean;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["warehouses"]["Insert"]>;
      };
      product_requests: {
        Row: {
          id: string;
          importer_id: string;
          assigned_supplier_id: string | null;
          product_name: string;
          category: string | null;
          quantity: string | null;
          budget: number | null;
          description: string | null;
          image_url: string | null;
          status: TrackingStatusDB;
          created_at: string;
        };
        Insert: {
          id?: string;
          importer_id: string;
          assigned_supplier_id?: string | null;
          product_name: string;
          category?: string | null;
          quantity?: string | null;
          budget?: number | null;
          description?: string | null;
          image_url?: string | null;
          status?: TrackingStatusDB;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["product_requests"]["Insert"]>;
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: { Args: Record<string, never>; Returns: boolean };
    };
    Enums: {
      user_role: UserRoleDB;
      tracking_status: TrackingStatusDB;
      vehicle_type: VehicleTypeDB;
    };
  };
}
