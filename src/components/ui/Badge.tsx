import { cn } from "@/lib/utils";
import { BadgeCheck, Clock, XCircle } from "lucide-react";
import type { VerificationStatus } from "@/lib/types";

type Variant = "verified" | "pending" | "rejected" | "neutral" | "accent";

const styles: Record<Variant, string> = {
  verified: "bg-green-50 text-green-700 border-green-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
  neutral: "bg-gray-100 text-gray-700 border-gray-200",
  accent: "bg-accent-50 text-accent-600 border-accent-200",
};

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        styles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: VerificationStatus }) {
  if (status === "verified")
    return (
      <Badge variant="verified">
        <BadgeCheck className="h-3.5 w-3.5" /> Verified
      </Badge>
    );
  if (status === "pending")
    return (
      <Badge variant="pending">
        <Clock className="h-3.5 w-3.5" /> Pending
      </Badge>
    );
  return (
    <Badge variant="rejected">
      <XCircle className="h-3.5 w-3.5" /> Rejected
    </Badge>
  );
}
