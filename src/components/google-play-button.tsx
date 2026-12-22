import { ArrowUpRight, Clock, Play, Wrench } from "lucide-react";
import { availabilityConfig, type AppItem } from "@/data/apps";
import { hasVerifiedPlayStoreUrl } from "@/data/app-assets";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Renders an active Google Play download button ONLY when a verified
 * Play Store URL is configured in src/data/app-assets.ts.
 * Otherwise renders a clear, honest status indicator (never a fake download button).
 */
export function GooglePlayButton({
  app,
  label,
  size = "lg",
  variant = "default",
  className,
}: {
  app: AppItem;
  label?: string;
  size?: "default" | "lg";
  variant?: "default" | "inverted";
  className?: string;
}) {
  const status = availabilityConfig[app.availability];

  if (hasVerifiedPlayStoreUrl(app.googlePlay)) {
    return (
      <a
        href={app.googlePlay.url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          buttonVariants({ variant: "default", size }),
          "h-12 px-6 text-base font-medium rounded-xl shadow-sm",
          variant === "inverted" &&
            "bg-white text-[#0F2557] hover:bg-white/90",
          className
        )}
      >
        <Play className="mr-2 h-4 w-4 fill-current" />
        {label || "Get it on Google Play"}
        <ArrowUpRight className="ml-1.5 h-4 w-4" />
      </a>
    );
  }

  const StatusIcon =
    app.availability === "in-development" ? Wrench : Clock;

  return (
    <span
      role="status"
      className={cn(
        "inline-flex h-12 items-center gap-2 rounded-xl border px-5 text-sm font-medium",
        variant === "inverted"
          ? "border-white/25 bg-white/10 text-white"
          : "border-border bg-muted/70 text-foreground",
        className
      )}
    >
      <StatusIcon className="h-4 w-4 shrink-0 opacity-80" />
      <span>{status.buttonFallbackLabel}</span>
    </span>
  );
}
