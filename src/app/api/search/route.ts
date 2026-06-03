import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { suppliers, drivers, warehouses, productRequests } from "@/lib/mock-data";

/**
 * Global search endpoint across suppliers, drivers, warehouses,
 * and product requests. Used by the homepage search component.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").toLowerCase().trim();
  const type = searchParams.get("type") ?? "all";

  if (!q) {
    return NextResponse.json({ results: [], message: "Empty query" });
  }

  const results: { type: string; id: string; label: string }[] = [];

  if (type === "all" || type === "suppliers") {
    suppliers
      .filter((s) => `${s.companyName} ${s.specialization}`.toLowerCase().includes(q))
      .forEach((s) => results.push({ type: "supplier", id: s.id, label: s.companyName }));
  }
  if (type === "all" || type === "drivers") {
    drivers
      .filter((d) => `${d.name} ${d.city}`.toLowerCase().includes(q))
      .forEach((d) => results.push({ type: "driver", id: d.id, label: d.name }));
  }
  if (type === "all" || type === "warehouses") {
    warehouses
      .filter((w) => `${w.name} ${w.city}`.toLowerCase().includes(q))
      .forEach((w) => results.push({ type: "warehouse", id: w.id, label: w.name }));
  }
  if (type === "all" || type === "products") {
    productRequests
      .filter((r) => `${r.productName} ${r.category}`.toLowerCase().includes(q))
      .forEach((r) => results.push({ type: "product", id: r.id, label: r.productName }));
  }

  return NextResponse.json({ count: results.length, results });
}
