import type { ProductCategory, TrackingStage } from "./types";

export const PRODUCT_CATEGORIES: { name: ProductCategory; ar: string; icon: string }[] = [
  { name: "Automotive", ar: "السيارات", icon: "Car" },
  { name: "Heavy Machinery", ar: "الآلات الثقيلة", icon: "Truck" },
  { name: "Industrial Equipment", ar: "المعدات الصناعية", icon: "Factory" },
  { name: "Clothing", ar: "الملابس", icon: "Shirt" },
  { name: "Furniture", ar: "الأثاث", icon: "Armchair" },
  { name: "Electronics", ar: "الإلكترونيات", icon: "Cpu" },
  { name: "General Products", ar: "منتجات عامة", icon: "Package" },
];

export const TRACKING_STAGES: TrackingStage[] = [
  { key: "request_received", labelAr: "تم استلام الطلب", labelEn: "Request Received" },
  { key: "supplier_found", labelAr: "تم العثور على المورد", labelEn: "Supplier Found" },
  { key: "negotiation", labelAr: "مرحلة التفاوض", labelEn: "Negotiation" },
  { key: "production", labelAr: "مرحلة الإنتاج", labelEn: "Production" },
  { key: "shipping", labelAr: "جاري الشحن", labelEn: "Shipping" },
  { key: "arrived", labelAr: "وصلت الشحنة", labelEn: "Arrived" },
  { key: "delivered", labelAr: "تم التسليم", labelEn: "Delivered" },
];

export const WHATSAPP_DEFAULT = "+8613800000000";

/** Helper to build a WhatsApp deep link. */
export function whatsappLink(phone: string, message = "Hello from MCG Global") {
  const clean = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
