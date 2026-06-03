import Image from "next/image";
import { MapPin, Maximize, Phone } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { whatsappLink } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import type { Warehouse } from "@/lib/types";

export function WarehouseCard({ warehouse }: { warehouse: Warehouse }) {
  return (
    <div className="card flex flex-col overflow-hidden">
      <div className="relative h-44 w-full bg-gray-100">
        <Image
          src={warehouse.photos[0]}
          alt={warehouse.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
        <span className="absolute right-3 top-3">
          <Badge variant={warehouse.available ? "verified" : "neutral"}>
            {warehouse.available ? "Available" : "Fully Booked"}
          </Badge>
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="font-semibold text-primary">{warehouse.name}</h3>
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <MapPin className="h-3.5 w-3.5" /> {warehouse.city}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-gray-50 p-3">
            <p className="flex items-center gap-1 text-xs text-gray-500">
              <Maximize className="h-3.5 w-3.5" /> Available space
            </p>
            <p className="font-semibold text-primary">{warehouse.availableSpace} m²</p>
          </div>
          <div className="rounded-lg bg-gray-50 p-3">
            <p className="text-xs text-gray-500">Price / m² / month</p>
            <p className="font-semibold text-accent">
              {formatCurrency(warehouse.pricePerSqm)}
            </p>
          </div>
        </div>

        <a
          href={whatsappLink(warehouse.contact, `Hi, I'd like to book space at ${warehouse.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-auto w-full"
        >
          <Phone className="h-4 w-4" /> Book / Contact
        </a>
      </div>
    </div>
  );
}
