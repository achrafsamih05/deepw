import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LogisticsTabs } from "@/components/logistics/LogisticsTabs";
import { getDrivers, getWarehouses } from "@/lib/queries";
import {
  mapDriver,
  mapWarehouse,
  type DriverRow,
  type WarehouseRow,
} from "@/lib/mappers";
import {
  drivers as mockDrivers,
  warehouses as mockWarehouses,
} from "@/lib/mock-data";
import type { Driver, Warehouse } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function LogisticsPage({
  searchParams,
}: {
  searchParams: { city?: string };
}) {
  const activeCity = searchParams.city;

  const [driverRows, warehouseRows] = await Promise.all([
    getDrivers({ city: activeCity }),
    getWarehouses({ city: activeCity }),
  ]);

  let drivers: Driver[] =
    driverRows.length > 0
      ? (driverRows as unknown as DriverRow[]).map(mapDriver)
      : mockDrivers;
  let warehouses: Warehouse[] =
    warehouseRows.length > 0
      ? (warehouseRows as unknown as WarehouseRow[]).map(mapWarehouse)
      : mockWarehouses;

  // Apply client-side city filter to mock data when DB is empty
  if (driverRows.length === 0 && activeCity) {
    drivers = drivers.filter(
      (d) => d.city.toLowerCase() === activeCity.toLowerCase(),
    );
  }
  if (warehouseRows.length === 0 && activeCity) {
    warehouses = warehouses.filter(
      (w) => w.city.toLowerCase() === activeCity.toLowerCase(),
    );
  }

  const cities = Array.from(
    new Set(
      [...mockDrivers, ...mockWarehouses, ...drivers, ...warehouses]
        .map((x) => x.city)
        .filter(Boolean),
    ),
  ).sort();

  return (
    <>
      <Navbar />
      <main className="container-page py-12">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-primary">Logistics & Warehouses</h1>
          <p className="mt-2 text-gray-500">
            Book trusted drivers and storage space for your shipments.
          </p>
        </header>

        {/* City filter */}
        {cities.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            <FilterChip label="All cities" href="/logistics" active={!activeCity} />
            {cities.map((c) => (
              <FilterChip
                key={c}
                label={c}
                href={`/logistics?city=${encodeURIComponent(c)}`}
                active={activeCity === c}
              />
            ))}
          </div>
        )}

        <LogisticsTabs drivers={drivers} warehouses={warehouses} />
      </main>
      <Footer />
    </>
  );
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
