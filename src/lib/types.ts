// ============================================================
// MCG Global — Shared Domain Types
// ============================================================

export type UserRole = "importer" | "supplier" | "driver" | "warehouse" | "admin";

export type VerificationStatus = "verified" | "pending" | "rejected";

export type ProductCategory =
  | "Automotive"
  | "Heavy Machinery"
  | "Industrial Equipment"
  | "Clothing"
  | "Furniture"
  | "Electronics"
  | "General Products";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  status: VerificationStatus;
  createdAt: string;
  flagged?: boolean;
}

export interface Supplier {
  id: string;
  companyName: string;
  logo: string;
  coverImage: string;
  specialization: ProductCategory;
  country: string;
  city: string;
  rating: number;
  reviewsCount: number;
  yearsOfExperience: number;
  verified: boolean;
  status: VerificationStatus;
  description: string;
  certificates: string[];
  whatsapp: string;
  products: SupplierProduct[];
}

export interface SupplierProduct {
  id: string;
  name: string;
  image: string;
  minOrder: string;
  priceRange: string;
}

export interface Driver {
  id: string;
  name: string;
  avatar: string;
  vehicleType: "Truck" | "Van" | "Car" | "Motorcycle";
  city: string;
  phone: string;
  available: boolean;
  rating: number;
  status: VerificationStatus;
}

export interface Warehouse {
  id: string;
  name: string;
  photos: string[];
  city: string;
  availableSpace: number; // sqm
  pricePerSqm: number; // USD / month
  available: boolean;
  contact: string;
  status: VerificationStatus;
}

export type TrackingStageKey =
  | "request_received"
  | "supplier_found"
  | "negotiation"
  | "production"
  | "shipping"
  | "arrived"
  | "delivered";

export interface TrackingStage {
  key: TrackingStageKey;
  labelAr: string;
  labelEn: string;
}

export interface ProductRequest {
  id: string;
  productName: string;
  category: ProductCategory;
  quantity: string;
  budget: number;
  description: string;
  imageName?: string;
  importerName: string;
  createdAt: string;
  currentStage: TrackingStageKey;
  assignedSupplierId?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "supplier" | "shipment" | "driver" | "system";
  read: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  from: "me" | "them";
  author: string;
  text: string;
  time: string;
}
