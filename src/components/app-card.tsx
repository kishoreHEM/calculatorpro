import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { AppItem } from "@/data/apps";
import { AppIconTile } from "@/components/app-icon";
import { AvailabilityBadge } from "@/components/availability-badge";
import { cn } from "@/lib/utils";

export type AppCardData = Pick<
  AppItem,
  | "slug"
  | "name"
  | "category"
  | "shortDescription"
  | "availability"
  | "iconKey"
  | "iconImage"
  | "accentGradient"
  | "highlights"
  | "playStoreUrl"
>;

export function AppCard({
  app,
  variant = "default",
  className,
}: {
  app: AppCardData;
  variant?: "default" | "featured";
  className?: string;
}) {
  return (
    <Link
      href={`/apps/${app.slug}`}
      className={cn(
        "group relative flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        variant === "featured" && "bg-gradient-to-b from-card to-muted/25",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <AppIconTile
          iconKey={app.iconKey}
          accentGradient={app.accentGradient}
          name={app.name}
          iconImage={app.iconImage}
          size="md"
        />
        <AvailabilityBadge
          availability={app.availability}
          hasStoreLink={Boolean(app.playStoreUrl)}
        />
      </div>

      <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-primary/80">
        {app.category}
      </div>

      <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2 group-hover:text-primary transition-colors">
        {app.name}
      </h3>

      <p className="text-sm leading-relaxed text-muted-foreground mb-5 flex-1">
        {app.shortDescription}
      </p>

      {variant === "featured" && app.highlights.length > 0 && (
        <ul className="space-y-1.5 mb-6 pt-4 border-t border-border/70">
          {app.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-xs font-medium text-foreground/85"
            >
              <Check className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex items-center justify-between pt-2 text-sm font-medium text-primary">
        <span>Explore application</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
