"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { AppCategory, AppItem } from "@/data/apps";
import { AppCard } from "@/components/app-card";
import { cn } from "@/lib/utils";

export function AppCatalogGrid({
  apps,
  categories,
}: {
  apps: AppItem[];
  categories: AppCategory[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | AppCategory
  >("All");

  const filteredApps =
    selectedCategory === "All"
      ? apps
      : apps.filter((app) => app.category === selectedCategory);

  const filterOptions: Array<"All" | AppCategory> = ["All", ...categories];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter applications by category"
        className="flex flex-wrap items-center gap-2 mb-8"
      >
        {filterOptions.map((category) => {
          const isSelected = selectedCategory === category;
          const count =
            category === "All"
              ? apps.length
              : apps.filter((a) => a.category === category).length;

          return (
            <button
              key={category}
              role="tab"
              aria-selected={isSelected}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all cursor-pointer",
                isSelected
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[11px] leading-none",
                  isSelected
                    ? "bg-white/20 text-primary-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-label={`${selectedCategory} applications`}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredApps.map((app, index) => (
          <motion.div
            key={app.slug}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="flex"
          >
            <AppCard app={app} className="w-full" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
