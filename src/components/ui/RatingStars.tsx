import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingStars({
  rating,
  reviewsCount,
  className,
}: {
  rating: number;
  reviewsCount?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "h-4 w-4",
              i < Math.round(rating)
                ? "fill-accent text-accent"
                : "text-gray-300",
            )}
          />
        ))}
      </div>
      <span className="text-sm font-semibold text-primary">
        {rating.toFixed(1)}
      </span>
      {typeof reviewsCount === "number" && (
        <span className="text-xs text-gray-400">({reviewsCount})</span>
      )}
    </div>
  );
}
