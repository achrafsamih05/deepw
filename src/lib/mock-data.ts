import { avatarUrl } from "./utils";
import type {
  Supplier,
  Driver,
  Warehouse,
  ProductRequest,
  NotificationItem,
  ChatMessage,
  User,
} from "./types";

const IMG = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;

// ----------------------------------------------------------------
// Suppliers
// ----------------------------------------------------------------
export const suppliers: Supplier[] = [
  {
    id: "sup-1",
    companyName: "Shenzhen AutoParts Co.",
    logo: avatarUrl("Shenzhen AutoParts", "0B1F3A"),
    coverImage: IMG("1486262715619-67b85e0b08d3"),
    specialization: "Automotive",
    country: "China",
    city: "Shenzhen",
    rating: 4.8,
    reviewsCount: 214,
    yearsOfExperience: 12,
    verified: true,
    status: "verified",
    description:
      "Leading manufacturer and exporter of OEM and aftermarket automotive parts, serving importers across Africa and the Middle East for over a decade.",
    certificates: ["ISO 9001", "IATF 16949", "CE Certified"],
    whatsapp: "+8613800000001",
    products: [
      { id: "p1", name: "Brake Pads Set", image: IMG("1565043666747-69f6646db940"), minOrder: "500 units", priceRange: "$8 - $15" },
      { id: "p2", name: "LED Headlights", image: IMG("1503376780353-7e6692767b70"), minOrder: "200 units", priceRange: "$25 - $60" },
      { id: "p3", name: "Engine Oil Filter", image: IMG("1486262715619-67b85e0b08d3"), minOrder: "1000 units", priceRange: "$2 - $5" },
    ],
  },
  {
    id: "sup-2",
    companyName: "Guangzhou Heavy Machines",
    logo: avatarUrl("Guangzhou Heavy", "FF7A00"),
    coverImage: IMG("1581091226825-a6a2a5aee158"),
    specialization: "Heavy Machinery",
    country: "China",
    city: "Guangzhou",
    rating: 4.6,
    reviewsCount: 98,
    yearsOfExperience: 18,
    verified: true,
    status: "verified",
    description:
      "Specialists in excavators, loaders, and construction machinery with full export documentation and after-sales support.",
    certificates: ["ISO 9001", "CE Certified"],
    whatsapp: "+8613800000002",
    products: [
      { id: "p4", name: "Mini Excavator 1.8T", image: IMG("1581091226825-a6a2a5aee158"), minOrder: "1 unit", priceRange: "$12,000 - $18,000" },
      { id: "p5", name: "Wheel Loader", image: IMG("1504328345606-18bbc8c9d7d1"), minOrder: "1 unit", priceRange: "$25,000 - $40,000" },
    ],
  },
  {
    id: "sup-3",
    companyName: "Yiwu Fashion Textiles",
    logo: avatarUrl("Yiwu Fashion", "0B1F3A"),
    coverImage: IMG("1441986300917-64674bd600d8"),
    specialization: "Clothing",
    country: "China",
    city: "Yiwu",
    rating: 4.9,
    reviewsCount: 340,
    yearsOfExperience: 9,
    verified: true,
    status: "verified",
    description:
      "Wholesale clothing and textiles exporter with low MOQ, fast turnaround, and custom branding capabilities.",
    certificates: ["OEKO-TEX", "BSCI"],
    whatsapp: "+8613800000003",
    products: [
      { id: "p6", name: "Cotton T-Shirts", image: IMG("1521572163474-6864f9cf17ab"), minOrder: "1000 pcs", priceRange: "$1.5 - $3" },
      { id: "p7", name: "Denim Jeans", image: IMG("1542272604-787c3835535d"), minOrder: "500 pcs", priceRange: "$4 - $9" },
    ],
  },
  {
    id: "sup-4",
    companyName: "Foshan Modern Furniture",
    logo: avatarUrl("Foshan Furniture", "FF7A00"),
    coverImage: IMG("1555041469-a586c61ea9bc"),
    specialization: "Furniture",
    country: "China",
    city: "Foshan",
    rating: 4.5,
    reviewsCount: 76,
    yearsOfExperience: 14,
    verified: false,
    status: "pending",
    description:
      "Modern home and office furniture manufacturer offering flat-pack shipping solutions and custom designs.",
    certificates: ["FSC Certified"],
    whatsapp: "+8613800000004",
    products: [
      { id: "p8", name: "Office Chair", image: IMG("1505843490538-5133c6c7d0e1"), minOrder: "100 units", priceRange: "$30 - $80" },
      { id: "p9", name: "Sofa Set", image: IMG("1555041469-a586c61ea9bc"), minOrder: "20 sets", priceRange: "$200 - $500" },
    ],
  },
  {
    id: "sup-5",
    companyName: "Shenzhen ElectroTech",
    logo: avatarUrl("ElectroTech", "0B1F3A"),
    coverImage: IMG("1518770660439-4636190af475"),
    specialization: "Electronics",
    country: "China",
    city: "Shenzhen",
    rating: 4.7,
    reviewsCount: 512,
    yearsOfExperience: 11,
    verified: true,
    status: "verified",
    description:
      "Consumer electronics and accessories exporter — phones, chargers, smart devices, and OEM electronics.",
    certificates: ["CE", "RoHS", "FCC"],
    whatsapp: "+8613800000005",
    products: [
      { id: "p10", name: "Wireless Earbuds", image: IMG("1572569511254-d8f925fe2cbb"), minOrder: "300 units", priceRange: "$5 - $12" },
      { id: "p11", name: "Power Banks 20000mAh", image: IMG("1609091839311-d5365f9ff1c5"), minOrder: "500 units", priceRange: "$6 - $14" },
    ],
  },
  {
    id: "sup-6",
    companyName: "Ningbo Industrial Solutions",
    logo: avatarUrl("Ningbo Industrial", "FF7A00"),
    coverImage: IMG("1565793298595-6a879b1d9492"),
    specialization: "Industrial Equipment",
    country: "China",
    city: "Ningbo",
    rating: 4.4,
    reviewsCount: 64,
    yearsOfExperience: 16,
    verified: true,
    status: "verified",
    description:
      "Industrial pumps, compressors, generators, and factory equipment with worldwide export experience.",
    certificates: ["ISO 9001", "CE"],
    whatsapp: "+8613800000006",
    products: [
      { id: "p12", name: "Diesel Generator 50kW", image: IMG("1565793298595-6a879b1d9492"), minOrder: "1 unit", priceRange: "$3,000 - $6,000" },
      { id: "p13", name: "Air Compressor", image: IMG("1504328345606-18bbc8c9d7d1"), minOrder: "5 units", priceRange: "$400 - $900" },
    ],
  },
];

export function getSupplierById(id: string) {
  return suppliers.find((s) => s.id === id);
}

// ----------------------------------------------------------------
// Drivers
// ----------------------------------------------------------------
export const drivers: Driver[] = [
  { id: "drv-1", name: "Amadou Diallo", avatar: avatarUrl("Amadou Diallo"), vehicleType: "Truck", city: "Dakar", phone: "+221770000001", available: true, rating: 4.7, status: "verified" },
  { id: "drv-2", name: "Kwame Mensah", avatar: avatarUrl("Kwame Mensah"), vehicleType: "Van", city: "Accra", phone: "+233240000002", available: false, rating: 4.3, status: "verified" },
  { id: "drv-3", name: "Tunde Bakare", avatar: avatarUrl("Tunde Bakare"), vehicleType: "Truck", city: "Lagos", phone: "+234810000003", available: true, rating: 4.9, status: "verified" },
  { id: "drv-4", name: "Youssef El Amrani", avatar: avatarUrl("Youssef El Amrani"), vehicleType: "Car", city: "Casablanca", phone: "+212660000004", available: true, rating: 4.5, status: "pending" },
  { id: "drv-5", name: "Brian Otieno", avatar: avatarUrl("Brian Otieno"), vehicleType: "Motorcycle", city: "Nairobi", phone: "+254700000005", available: true, rating: 4.2, status: "verified" },
  { id: "drv-6", name: "Samuel Okafor", avatar: avatarUrl("Samuel Okafor"), vehicleType: "Van", city: "Abuja", phone: "+234810000006", available: false, rating: 4.6, status: "verified" },
];

// ----------------------------------------------------------------
// Warehouses
// ----------------------------------------------------------------
export const warehouses: Warehouse[] = [
  {
    id: "wh-1",
    name: "Lagos Port Logistics Hub",
    photos: [IMG("1553413077-190dd305871c"), IMG("1586528116311-ad8dd3c8310d")],
    city: "Lagos",
    availableSpace: 2500,
    pricePerSqm: 8,
    available: true,
    contact: "+234810000010",
    status: "verified",
  },
  {
    id: "wh-2",
    name: "Dakar Free Zone Warehouse",
    photos: [IMG("1586528116311-ad8dd3c8310d"), IMG("1553413077-190dd305871c")],
    city: "Dakar",
    availableSpace: 1200,
    pricePerSqm: 6,
    available: true,
    contact: "+221770000011",
    status: "verified",
  },
  {
    id: "wh-3",
    name: "Casablanca Cold Storage",
    photos: [IMG("1601584115197-04ecc0da31d7")],
    city: "Casablanca",
    availableSpace: 800,
    pricePerSqm: 12,
    available: false,
    contact: "+212660000012",
    status: "pending",
  },
  {
    id: "wh-4",
    name: "Nairobi Distribution Center",
    photos: [IMG("1581094794329-c8112a89af12")],
    city: "Nairobi",
    availableSpace: 3000,
    pricePerSqm: 7,
    available: true,
    contact: "+254700000013",
    status: "verified",
  },
];

// ----------------------------------------------------------------
// Product Requests
// ----------------------------------------------------------------
export const productRequests: ProductRequest[] = [
  {
    id: "req-1001",
    productName: "LED Headlights (Aftermarket)",
    category: "Automotive",
    quantity: "500 units",
    budget: 18000,
    description: "Looking for high-quality LED headlights compatible with Toyota Hilux 2018-2022.",
    importerName: "Tunde Bakare",
    createdAt: "2025-01-12",
    currentStage: "production",
    assignedSupplierId: "sup-1",
  },
  {
    id: "req-1002",
    productName: "Cotton T-Shirts (Custom Print)",
    category: "Clothing",
    quantity: "5000 pcs",
    budget: 12000,
    description: "Custom branded cotton t-shirts, 180gsm, mixed sizes.",
    importerName: "Amina Sow",
    createdAt: "2025-01-20",
    currentStage: "negotiation",
    assignedSupplierId: "sup-3",
  },
  {
    id: "req-1003",
    productName: "Diesel Generator 50kW",
    category: "Industrial Equipment",
    quantity: "3 units",
    budget: 15000,
    description: "Need silent diesel generators for retail distribution.",
    importerName: "Kwame Mensah",
    createdAt: "2025-02-01",
    currentStage: "shipping",
    assignedSupplierId: "sup-6",
  },
  {
    id: "req-1004",
    productName: "Wireless Earbuds",
    category: "Electronics",
    quantity: "2000 units",
    budget: 16000,
    description: "OEM wireless earbuds with custom packaging.",
    importerName: "Brian Otieno",
    createdAt: "2025-02-08",
    currentStage: "request_received",
  },
];

export function getRequestById(id: string) {
  return productRequests.find((r) => r.id === id);
}

// ----------------------------------------------------------------
// Notifications
// ----------------------------------------------------------------
export const notifications: NotificationItem[] = [
  { id: "n1", title: "Supplier Response", message: "Shenzhen AutoParts Co. accepted your request #req-1001.", type: "supplier", read: false, createdAt: "2025-02-09T10:30:00Z" },
  { id: "n2", title: "Shipment Update", message: "Your shipment for #req-1003 is now in transit.", type: "shipment", read: false, createdAt: "2025-02-08T14:05:00Z" },
  { id: "n3", title: "Driver Assigned", message: "Tunde Bakare (Truck) has been assigned to your delivery in Lagos.", type: "driver", read: true, createdAt: "2025-02-07T09:00:00Z" },
  { id: "n4", title: "Welcome to MCG Global", message: "Complete your profile to unlock verified supplier access.", type: "system", read: true, createdAt: "2025-02-01T08:00:00Z" },
];

// ----------------------------------------------------------------
// Chat Messages
// ----------------------------------------------------------------
export const chatMessages: ChatMessage[] = [
  { id: "m1", from: "them", author: "Shenzhen AutoParts", text: "Hello! We received your request for LED headlights.", time: "09:30" },
  { id: "m2", from: "me", author: "You", text: "Great! Can you confirm the price for 500 units?", time: "09:32" },
  { id: "m3", from: "them", author: "Shenzhen AutoParts", text: "Sure — $12/unit FOB Shenzhen. MOQ met.", time: "09:35" },
  { id: "m4", from: "me", author: "You", text: "Sounds good. Please send a proforma invoice.", time: "09:36" },
];

// ----------------------------------------------------------------
// Admin: Users / Applications
// ----------------------------------------------------------------
export const adminUsers: User[] = [
  { id: "u1", name: "Foshan Modern Furniture", email: "sales@foshan-furniture.cn", role: "supplier", avatar: avatarUrl("Foshan Modern Furniture", "FF7A00"), status: "pending", createdAt: "2025-02-05" },
  { id: "u2", name: "Youssef El Amrani", email: "youssef@drivers.mcg", role: "driver", avatar: avatarUrl("Youssef El Amrani"), status: "pending", createdAt: "2025-02-06" },
  { id: "u3", name: "Casablanca Cold Storage", email: "info@casa-storage.ma", role: "warehouse", avatar: avatarUrl("Casablanca Cold Storage"), status: "pending", createdAt: "2025-02-04" },
  { id: "u4", name: "Tunde Bakare", email: "tunde@importers.mcg", role: "importer", avatar: avatarUrl("Tunde Bakare"), status: "verified", createdAt: "2025-01-10" },
  { id: "u5", name: "Spam Account 88", email: "promo-bot-883@tempmail.io", role: "supplier", avatar: avatarUrl("Spam 88", "cc0000"), status: "pending", createdAt: "2025-02-09", flagged: true },
  { id: "u6", name: "Cheap Deals Express", email: "noreply-deals@spammy.xyz", role: "supplier", avatar: avatarUrl("Cheap Deals", "cc0000"), status: "pending", createdAt: "2025-02-09", flagged: true },
];

// ----------------------------------------------------------------
// Aggregated admin stats
// ----------------------------------------------------------------
export const adminStats = {
  totalUsers: 1284,
  pendingApplications: adminUsers.filter((u) => u.status === "pending").length,
  activeShipments: productRequests.length,
  flaggedAccounts: adminUsers.filter((u) => u.flagged).length,
};
