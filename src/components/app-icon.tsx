"use client";

import { useState } from "react";
import {
  Activity,
  Bell,
  Bookmark,
  Briefcase,
  Calculator,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Clock,
  Coins,
  Copy,
  Crop,
  Crosshair,
  Eraser,
  FileText,
  Flag,
  Folder,
  Gamepad2,
  Hash,
  History,
  Layers,
  ListChecks,
  MessageSquareText,
  Monitor,
  Percent,
  Rocket,
  Scale,
  ScanText,
  Search,
  Share2,
  ShieldCheck,
  Sliders,
  Sparkles,
  Trophy,
  WifiOff,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { AppIconKey, FeatureIconKey } from "@/data/apps";
import { cn } from "@/lib/utils";

const appIconMap: Record<AppIconKey, LucideIcon> = {
  calculator: Calculator,
  "scan-text": ScanText,
  briefcase: Briefcase,
  "check-square": CheckSquare,
  "gamepad-2": Gamepad2,
  "message-square-text": MessageSquareText,
  rocket: Rocket,
};

const featureIconMap: Record<FeatureIconKey, LucideIcon> = {
  calculator: Calculator,
  activity: Activity,
  history: History,
  coins: Coins,
  hash: Hash,
  scale: Scale,
  percent: Percent,
  clock: Clock,
  "scan-text": ScanText,
  "file-text": FileText,
  crop: Crop,
  folder: Folder,
  "shield-check": ShieldCheck,
  "wifi-off": WifiOff,
  bell: Bell,
  search: Search,
  bookmark: Bookmark,
  calendar: Calendar,
  "check-circle": CheckCircle2,
  sparkles: Sparkles,
  "list-checks": ListChecks,
  flag: Flag,
  layers: Layers,
  "gamepad-2": Gamepad2,
  trophy: Trophy,
  zap: Zap,
  sliders: Sliders,
  eraser: Eraser,
  copy: Copy,
  "share-2": Share2,
  "message-square-text": MessageSquareText,
  rocket: Rocket,
  crosshair: Crosshair,
  monitor: Monitor,
  wrench: Wrench,
};

export function AppIconTile({
  iconKey,
  accentGradient,
  name,
  iconImage,
  size = "md",
  className,
}: {
  iconKey: AppIconKey;
  accentGradient: string;
  name: string;
  iconImage?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = appIconMap[iconKey];
  const sizeClasses = {
    sm: "h-11 w-11 rounded-xl",
    md: "h-14 w-14 rounded-2xl",
    lg: "h-20 w-20 rounded-[1.35rem]",
  };
  const iconSizes = {
    sm: "h-5 w-5",
    md: "h-7 w-7",
    lg: "h-10 w-10",
  };

  if (iconImage && !imgFailed) {
    return (
      <div
        className={cn(
          "relative overflow-hidden shadow-md ring-1 ring-black/8 dark:ring-white/15 shrink-0 bg-white",
          sizeClasses[size],
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={iconImage}
          alt={`${name} app icon`}
          width={size === "lg" ? 80 : size === "md" ? 56 : 44}
          height={size === "lg" ? 80 : size === "md" ? 56 : 44}
          decoding="async"
          className="h-full w-full object-cover"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center bg-gradient-to-br text-white shadow-md shadow-primary/10 ring-1 ring-black/5 shrink-0",
        accentGradient,
        sizeClasses[size],
        className
      )}
      aria-hidden="true"
    >
      <Icon className={iconSizes[size]} strokeWidth={1.9} />
    </div>
  );
}

export function FeatureIcon({
  iconKey,
  className,
}: {
  iconKey: FeatureIconKey;
  className?: string;
}) {
  const Icon = featureIconMap[iconKey];
  return <Icon className={className} />;
}
