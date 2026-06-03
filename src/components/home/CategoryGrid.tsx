import Link from "next/link";
import {
  Car,
  Truck,
  Factory,
  Shirt,
  Armchair,
  Cpu,
  Package,
  type LucideIcon,
} from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = {
  Car,
  Truck,
  Factory,
  Shirt,
  Armchair,
  Cpu,
  Package,
};

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {PRODUCT_CATEGORIES.map((cat) => {
        const Icon = ICONS[cat.icon] ?? Package;
        return (
          <Link
            key={cat.name}
            href={`/suppliers?category=${encodeURIComponent(cat.name)}`}
            className="card group flex flex-col items-center gap-3 p-6 text-center transition hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-50 text-primary transition group-hover:bg-accent group-hover:text-white">
              <Icon className="h-7 w-7" />
            </span>
            <div>
              <p className="font-semibold text-primary">{cat.name}</p>
              <p dir="rtl" className="text-xs text-gray-500">
                {cat.ar}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
