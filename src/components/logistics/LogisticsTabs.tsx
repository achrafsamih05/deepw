"use client";

import { useState } from "react";
import { Truck, Warehouse as WarehouseIcon } from "lucide-react";
import { DriverCard } from "@/components/logistics/DriverCard";
import { WarehouseCard } from "@/components/logistics/WarehouseCard";
import { cn } from "@/lib/utils";
import type { Driver, Warehouse } from "@/lib/types";

export function LogisticsTabs({
  drivers,
  warehouses,
}: {
  drivers: Driver[];
  warehouses: Warehouse[];
}) {
  const [tab, setTab] = useState<"drivers" | "warehouses">("drivers");

  return (
    <div>
      <div className="mb-8 inline-flex rounded-lg border border-gray-200 bg-white p-1">
        <button
          onClick={() => setTab("drivers")}
          className={cn(
            "flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition",
            tab === "drivers" ? "bg-accent text-white" : "text-primary hover:bg-gray-50",
          )}
        >
          <Truck className="h-4 w-4" /> Drivers
        </button>
        <button
          onClick={() => setTab("warehouses")}
          className={cn(
            "flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition",
            tab === "warehouses" ? "bg-accent text-white" : "text-primary hover:bg-gray-50",
          )}
        >
          <WarehouseIcon className="h-4 w-4" /> Warehouses
        </button>
      </div>

      {tab === "drivers" ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {drivers.map((d) => (
            <DriverCard key={d.id} driver={d} />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {warehouses.map((w) => (
            <WarehouseCard key={w.id} warehouse={w} />
          ))}
        </div>
      )}
    </div>
  );
}
