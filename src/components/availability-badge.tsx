import { availabilityConfig, type AppAvailability } from "@/data/apps";
import { cn } from "@/lib/utils";

export function AvailabilityBadge({
  availability,
  hasStoreLink = false,
  className,
}: {
  availability: AppAvailability;
  hasStoreLink?: boolean;
  className?: string;
}) {
  const config = availabilityConfig[availability];
  const label =
    availability === "available" && !hasStoreLink
      ? "Android App — Store Link Pending"
      : config.label;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        config.badgeClassName,
        className
      )}
    >
      <span
        className={cn("h-1.5 w-1.5 rounded-full shrink-0", config.dotClassName)}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
