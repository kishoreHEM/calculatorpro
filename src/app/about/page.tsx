import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllApps } from "@/data/apps";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}, our product principles, and the mobile applications we build for everyday life.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const apps = getAllApps();

  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 py-16 md:py-24">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
        About {siteConfig.name}
      </p>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-8">
        Building reliable apps for everyday life.
      </h1>

      <div className="space-y-10 text-base sm:text-lg leading-relaxed text-muted-foreground">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground">Our Mission</h2>
          <p>
            At <strong className="text-foreground">{siteConfig.name}</strong>,
            our mission is straightforward: create thoughtfully designed,
            dependable mobile applications that solve real everyday problems
            without compromising user privacy or clarity.
          </p>
          <p>
            Too many everyday utility apps on mobile stores are cluttered with
            intrusive ads, unnecessary permissions, or dated interfaces. We
            started with{" "}
            <Link
              href="/apps/calculator-pro"
              className="font-medium text-primary hover:underline"
            >
              Calculator Pro
            </Link>{" "}
            to prove that a daily tool can be fast, offline, and distraction-free
            — and we apply those same principles across our growing portfolio.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground">
            What Guides Our Work
          </h2>
          <ul className="list-disc pl-6 space-y-3">
            <li>
              <strong className="text-foreground">Privacy First:</strong> We
              design around minimal permissions and local on-device processing
              wherever possible.
            </li>
            <li>
              <strong className="text-foreground">Design Focused:</strong>{" "}
              Utility software deserves clean typography, balanced layouts, and
              calm, intuitive interactions.
            </li>
            <li>
              <strong className="text-foreground">Practical Value:</strong>{" "}
              Every feature exists to save time—whether solving scientific
              equations, scanning documents into PDFs, or tracking government
              recruitment updates.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground">
            Our Application Portfolio
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {apps.map((app) => (
              <Link
                key={app.slug}
                href={`/apps/${app.slug}`}
                className="group rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/35 hover:shadow-md"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                  {app.category}
                </div>
                <div className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1.5">
                  {app.name}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  {app.shortDescription}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                  View app
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
