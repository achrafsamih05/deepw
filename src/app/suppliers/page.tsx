import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SupplierCard } from "@/components/suppliers/SupplierCard";
import { getSuppliers } from "@/lib/queries";
import { mapSupplier, type SupplierRow } from "@/lib/mappers";
import { suppliers as mockSuppliers } from "@/lib/mock-data";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import type { ProductCategory, Supplier } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function SuppliersPage({
  searchParams,
}: {
  searchParams: { category?: string; city?: string };
}) {
  const activeCategory = searchParams.category as ProductCategory | undefined;
  const activeCity = searchParams.city;

  // Live query first; fall back to mock data when DB is empty (dev/demo).
  const rows = await getSuppliers({
    city: activeCity,
    specialization: activeCategory,
  });

  let suppliers: Supplier[] =
    rows.length > 0
      ? (rows as unknown as SupplierRow[]).map(mapSupplier)
      : mockSuppliers;

  if (rows.length === 0) {
    if (activeCategory) {
      suppliers = suppliers.filter((s) => s.specialization === activeCategory);
    }
    if (activeCity) {
      suppliers = suppliers.filter(
        (s) => s.city.toLowerCase() === activeCity.toLowerCase(),
      );
    }
  }

  const cities = Array.from(
    new Set(
      (rows.length > 0 ? suppliers : mockSuppliers)
        .map((s) => s.city)
        .filter(Boolean),
    ),
  ).sort();

  return (
    <>
      <Navbar />
      <main className="container-page py-12">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-primary">Suppliers</h1>
          <p className="mt-2 text-gray-500">
            Discover verified Chinese manufacturers ready to export.
          </p>
        </header>

        {/* Category filter */}
        <div className="mb-4 flex flex-wrap gap-2">
          <FilterChip
            label="All categories"
            href={buildHref({ city: activeCity })}
            active={!activeCategory}
          />
          {PRODUCT_CATEGORIES.map((c) => (
            <FilterChip
              key={c.name}
              label={c.name}
              href={buildHref({ category: c.name, city: activeCity })}
              active={activeCategory === c.name}
            />
          ))}
        </div>

        {/* City filter */}
        {cities.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            <FilterChip
              label="All cities"
              href={buildHref({ category: activeCategory })}
              active={!activeCity}
            />
            {cities.map((c) => (
              <FilterChip
                key={c}
                label={c}
                href={buildHref({ category: activeCategory, city: c })}
                active={activeCity === c}
              />
            ))}
          </div>
        )}

        {suppliers.length === 0 ? (
          <p className="rounded-xl border border-dashed border-gray-300 p-12 text-center text-gray-500">
            No suppliers found for the selected filters.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suppliers.map((s) => (
              <SupplierCard key={s.id} supplier={s} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}

function buildHref(params: { category?: string; city?: string }) {
  const sp = new URLSearchParams();
  if (params.category) sp.set("category", params.category);
  if (params.city) sp.set("city", params.city);
  const qs = sp.toString();
  return qs ? `/suppliers?${qs}` : "/suppliers";
}

function FilterChip({
  label,
  href,
  active,
}: {
  label: string;
  href: string;
  active: boolean;
}) {
  return (
    <a
      href={href}
      className={
        "rounded-full border px-4 py-1.5 text-sm font-medium transition " +
        (active
          ? "border-accent bg-accent text-white"
          : "border-gray-200 bg-white text-primary hover:border-accent/40")
      }
    >
      {label}
    </a>
  );
}
