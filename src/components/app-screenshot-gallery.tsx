"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Image as ImageIcon,
  ImageOff,
  X,
} from "lucide-react";
import type { AppScreenshot } from "@/data/app-assets";
import { Button } from "@/components/ui/button";

function ScreenshotItem({
  shot,
  orientation = "portrait",
  onExpand,
}: {
  shot: AppScreenshot;
  orientation?: "portrait" | "landscape";
  onExpand: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const isLandscape = orientation === "landscape";
  const cardWidth = isLandscape
    ? "w-[86vw] sm:w-[420px] md:w-[480px]"
    : "w-[76vw] sm:w-[270px] md:w-[280px]";
  const aspectClass = isLandscape ? "aspect-video" : "aspect-[9/16]";

  if (failed) {
    return (
      <div
        className={`snap-start shrink-0 ${cardWidth} rounded-2xl border border-dashed border-border bg-card/70 p-6 flex flex-col items-center justify-center text-center ${aspectClass}`}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-muted-foreground mb-3">
          <ImageOff className="h-5 w-5" />
        </div>
        <p className="text-xs font-medium text-foreground mb-1">
          Screenshot unavailable
        </p>
        <p className="text-[11px] text-muted-foreground">{shot.alt}</p>
      </div>
    );
  }

  return (
    <figure
      className={`group snap-start shrink-0 ${cardWidth} overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md flex flex-col`}
    >
      <button
        type="button"
        onClick={onExpand}
        aria-label={`View larger screenshot: ${shot.alt}`}
        className={`relative ${aspectClass} w-full overflow-hidden bg-muted cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={shot.src}
          alt={shot.alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="pointer-events-none absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <Expand className="h-3.5 w-3.5" />
        </span>
      </button>
      {shot.caption && (
        <figcaption className="px-4 py-3 text-xs text-muted-foreground border-t border-border/60">
          {shot.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function AppScreenshotGallery({
  appName,
  screenshots,
  orientation = "portrait",
}: {
  appName: string;
  screenshots: AppScreenshot[];
  orientation?: "portrait" | "landscape";
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, screenshots.length]);

  const scrollByCards = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = direction === "next" ? 300 : -300;
    el.scrollBy({ left: distance, behavior: "smooth" });
  };

  if (screenshots.length === 0) {
    const isLandscape = orientation === "landscape";
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card/60 p-8 sm:p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/8 text-primary mb-4">
          <ImageIcon className="h-6 w-6" />
        </div>
        <h3 className="text-base font-semibold text-foreground mb-1.5">
          {isLandscape
            ? "Official landscape gameplay screenshots coming soon"
            : "Official screenshots coming soon"}
        </h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          {isLandscape
            ? `Authentic widescreen (16:9 landscape) Android gameplay screenshots for ${appName} will be published here soon.`
            : `Official Android screenshots for ${appName} will be published here soon.`}
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-muted-foreground">
          Swipe or tap any screenshot to enlarge ({screenshots.length}{" "}
          {screenshots.length === 1 ? "screen" : "screens"})
        </p>
        {screenshots.length > 2 && (
          <div className="hidden sm:flex items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              aria-label="Scroll screenshots left"
              onClick={() => scrollByCards("prev")}
              className="rounded-lg"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              aria-label="Scroll screenshots right"
              onClick={() => scrollByCards("next")}
              className="rounded-lg"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
      >
        {screenshots.map((shot, index) => (
          <ScreenshotItem
            key={shot.src}
            shot={shot}
            orientation={orientation}
            onExpand={() => setActiveIndex(index)}
          />
        ))}
      </div>

      {activeIndex !== null && screenshots[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${appName} screenshot preview`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative ${orientation === "landscape" ? "max-w-4xl" : "max-w-md"} w-full flex flex-col items-center`}
          >
            <div className="flex w-full items-center justify-between mb-3 text-white">
              <span className="text-xs font-medium opacity-80">
                {activeIndex + 1} / {screenshots.length}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Close screenshot preview"
                onClick={() => setActiveIndex(null)}
                className="text-white hover:bg-white/15 hover:text-white rounded-lg"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="relative w-full overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={screenshots[activeIndex].src}
                alt={screenshots[activeIndex].alt}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>

            {screenshots[activeIndex].caption && (
              <p className="mt-3 text-center text-sm text-white/85">
                {screenshots[activeIndex].caption}
              </p>
            )}

            {screenshots.length > 1 && (
              <div className="mt-4 flex items-center gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + screenshots.length) %
                        screenshots.length
                    )
                  }
                  className="rounded-lg"
                >
                  <ChevronLeft className="mr-1 h-4 w-4" />
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % screenshots.length)
                  }
                  className="rounded-lg"
                >
                  Next
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
