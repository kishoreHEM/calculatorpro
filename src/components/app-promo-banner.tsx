"use client";

import { useState } from "react";
import type { AppPromotionalGraphic } from "@/data/app-assets";

export function AppPromoBanner({
  graphic,
}: {
  graphic?: AppPromotionalGraphic;
}) {
  const [failed, setFailed] = useState(false);

  if (!graphic || failed) {
    return null;
  }

  return (
    <div className="mb-10 overflow-hidden rounded-2xl border border-border bg-muted/40 shadow-sm">
      <div className="relative aspect-[1024/500] w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={graphic.src}
          alt={graphic.alt}
          loading="eager"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
