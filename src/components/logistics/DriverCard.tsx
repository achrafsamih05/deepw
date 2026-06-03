import Image from "next/image";
import { Truck, Car, Bike, Package, Phone, MapPin } from "lucide-react";
import { RatingStars } from "@/components/ui/RatingStars";
import { Badge } from "@/components/ui/Badge";
import { whatsappLink } from "@/lib/constants";
import type { Driver } from "@/lib/types";

const vehicleIcon = {
  Truck: Truck,
  Van: Package,
  Car: Car,
  Motorcycle: Bike,
} as const;

export function DriverCard({ driver }: { driver: Driver }) {
  const VIcon = vehicleIcon[driver.vehicleType];
  return (
    <div className="card flex flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <Image
          src={driver.avatar}
          alt={driver.name}
          width={48}
          height={48}
          className="h-12 w-12 rounded-full"
        />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-primary">{driver.name}</h3>
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <MapPin className="h-3.5 w-3.5" /> {driver.city}
          </span>
        </div>
        <Badge variant={driver.available ? "verified" : "neutral"}>
          {driver.available ? "Available" : "Busy"}
        </Badge>
      </div>

      <div className="flex items-center justify-between rounded-lg bg-primary-50 px-3 py-2">
        <span className="flex items-center gap-2 text-sm font-medium text-primary">
          <VIcon className="h-4 w-4 text-accent" /> {driver.vehicleType}
        </span>
        <RatingStars rating={driver.rating} />
      </div>

      <a
        href={whatsappLink(driver.phone, `Hi ${driver.name}, I'd like to book a delivery.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary w-full"
      >
        <Phone className="h-4 w-4" /> Contact Driver
      </a>
    </div>
  );
}
