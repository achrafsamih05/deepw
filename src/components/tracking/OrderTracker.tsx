import { Check } from "lucide-react";
import { TRACKING_STAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { TrackingStageKey } from "@/lib/types";

export function OrderTracker({
  currentStage,
  compact = false,
}: {
  currentStage: TrackingStageKey;
  compact?: boolean;
}) {
  const currentIndex = TRACKING_STAGES.findIndex((s) => s.key === currentStage);

  return (
    <ol
      className={cn(
        "relative",
        compact ? "flex gap-1 overflow-x-auto pb-2" : "space-y-0",
      )}
    >
      {TRACKING_STAGES.map((stage, idx) => {
        const done = idx < currentIndex;
        const active = idx === currentIndex;
        const reached = idx <= currentIndex;

        if (compact) {
          return (
            <li key={stage.key} className="flex flex-1 flex-col items-center text-center">
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold",
                  reached ? "bg-accent text-white" : "bg-gray-200 text-gray-500",
                )}
              >
                {done ? <Check className="h-4 w-4" /> : idx + 1}
              </span>
              <span className="mt-1 hidden text-[10px] text-gray-500 sm:block">
                {stage.labelEn}
              </span>
            </li>
          );
        }

        return (
          <li key={stage.key} className="relative flex gap-4 pb-8 last:pb-0">
            {/* connector line */}
            {idx !== TRACKING_STAGES.length - 1 && (
              <span
                className={cn(
                  "absolute left-[15px] top-8 h-full w-0.5",
                  done ? "bg-accent" : "bg-gray-200",
                )}
              />
            )}
            <span
              className={cn(
                "z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition",
                done && "border-accent bg-accent text-white",
                active && "border-accent bg-white text-accent ring-4 ring-accent/15",
                !reached && "border-gray-200 bg-white text-gray-400",
              )}
            >
              {done ? <Check className="h-4 w-4" /> : idx + 1}
            </span>
            <div className="pt-1">
              <p
                className={cn(
                  "font-semibold",
                  reached ? "text-primary" : "text-gray-400",
                )}
              >
                {stage.labelEn}
              </p>
              <p
                dir="rtl"
                className={cn(
                  "text-sm",
                  reached ? "text-gray-500" : "text-gray-300",
                )}
              >
                {stage.labelAr}
              </p>
              {active && (
                <span className="mt-1 inline-block rounded-full bg-accent-50 px-2 py-0.5 text-xs font-medium text-accent">
                  Current stage
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
