import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getAllApps, getAllCategories } from "@/data/apps";
import { AppCatalogGrid } from "@/components/app-catalog-grid";

export const metadata: Metadata = {
  title: "Applications",
  description: `Explore all seven Android applications published by ${siteConfig.name}: Calculator Pro, Cam DocScanner, India Govt Jobs Alerts, To Do Pro, Tetris Pro, Wipetext, and Space Impact X.`,
  alternates: {
    canonical: "/apps",
  },
};

export default function AppsDirectoryPage() {
  const apps = getAllApps();
  const categories = getAllCategories();

  return (
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24">
      <div className="max-w-2xl mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          Application Portfolio
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
          Our Applications
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Every application in our catalog is built with clean design, clear
          privacy standards, and dedicated user support.
        </p>
      </div>

      <AppCatalogGrid apps={apps} categories={categories} />
    </div>
  );
}
