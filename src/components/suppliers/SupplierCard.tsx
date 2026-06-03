import Link from "next/link";
import Image from "next/image";
import { BadgeCheck, MapPin, Briefcase, ArrowUpRight } from "lucide-react";
import { RatingStars } from "@/components/ui/RatingStars";
import { Badge } from "@/components/ui/Badge";
import type { Supplier } from "@/lib/types";

export function SupplierCard({ supplier }: { supplier: Supplier }) {
  return (
    <Link
      href={`/suppliers/${supplier.id}`}
      className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-36 w-full overflow-hidden bg-gray-100">
        <Image
          src={supplier.coverImage}
          alt={supplier.companyName}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition group-hover:scale-105"
        />
        {supplier.verified && (
          <span className="absolute right-3 top-3">
            <Badge variant="verified">
              <BadgeCheck className="h-3.5 w-3.5" /> Verified
            </Badge>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-3">
          <Image
            src={supplier.logo}
            alt={`${supplier.companyName} logo`}
            width={44}
            height={44}
            className="h-11 w-11 rounded-lg border border-gray-100"
          />
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-primary group-hover:text-accent">
              {supplier.companyName}
            </h3>
            <p className="text-xs text-gray-500">{supplier.specialization}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {supplier.city}, {supplier.country}
          </span>
          <span className="flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5" /> {supplier.yearsOfExperience} yrs
          </span>
        </div>

        <RatingStars rating={supplier.rating} reviewsCount={supplier.reviewsCount} />

        <div className="mt-auto flex items-center justify-between pt-2 text-sm font-semibold text-accent">
          View profile
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}
