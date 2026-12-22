"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Cpu,
  Mail,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import type { AppCategory, AppItem } from "@/data/apps";
import { AppCard } from "@/components/app-card";
import { AppCatalogGrid } from "@/components/app-catalog-grid";
import { AppIconTile } from "@/components/app-icon";
import { AvailabilityBadge } from "@/components/availability-badge";

const whyChooseUs = [
  {
    icon: ShieldCheck,
    title: "Privacy by Default",
    description:
      "We design our apps around minimal permissions and local on-device processing—never unnecessary tracking or invasive data collection.",
  },
  {
    icon: Sparkles,
    title: "Minimal, Focused Interfaces",
    description:
      "Clean typography, balanced layouts, and distraction-free workflows so you can accomplish your task in seconds.",
  },
  {
    icon: Zap,
    title: "Fast & Reliable Performance",
    description:
      "Lightweight Android engineering tuned for instant launches, smooth interactions, and dependable offline capability where it matters.",
  },
  {
    icon: Smartphone,
    title: "Built for Real Everyday Utility",
    description:
      "Every product solves a clear daily problem—from scientific math and document scanning to career and exam awareness.",
  },
];

const innovationSteps = [
  {
    step: "01",
    title: "Everyday Problem Research",
    description:
      "We study everyday mobile workflows to spot categories cluttered with bloated, ad-heavy, or confusing software.",
  },
  {
    step: "02",
    title: "Clarity-First Interface Design",
    description:
      "We strip away visual noise and craft intuitive layouts that feel immediately familiar on modern Android devices.",
  },
  {
    step: "03",
    title: "Privacy-First Engineering",
    description:
      "Core features are built to run fast and reliably on-device, minimizing external dependencies and respecting user trust.",
  },
  {
    step: "04",
    title: "Continuous Refinement",
    description:
      "We listen directly to user feedback, fix edge cases promptly, and iterate thoughtfully without sacrificing simplicity.",
  },
];

export function HomeClient({
  allApps,
  featuredApps,
  categories,
}: {
  allApps: AppItem[];
  featuredApps: AppItem[];
  categories: AppCategory[];
}) {
  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border/70 bg-background">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(15,37,87,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(96,165,250,0.12),transparent_70%)]"
        />
        <div className="container relative mx-auto max-w-6xl px-4 sm:px-6 pt-20 pb-20 md:pt-28 md:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-primary mb-6">
                <Compass className="h-3.5 w-3.5" />
                <span>{siteConfig.name} — Independent Mobile App Publisher</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-foreground leading-[1.08] mb-6">
                Apps designed for{" "}
                <span className="text-primary">everyday life.</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl mb-9">
                We craft purposeful Android applications across utilities,
                productivity, and careers—combining refined design, dependable
                performance, and respect for your privacy.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href="#featured-apps"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "h-12 w-full sm:w-auto rounded-xl px-7 text-base font-medium shadow-md shadow-primary/15"
                  )}
                >
                  Explore Applications
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="#innovation"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-12 w-full sm:w-auto rounded-xl px-7 text-base font-medium"
                  )}
                >
                  Our Approach
                </Link>
              </div>
            </motion.div>

            {/* Right-side clean 6-app suite showcase */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl border border-border/90 bg-muted/40 p-4 sm:p-5 shadow-xl shadow-primary/5">
                <div className="flex items-center justify-between mb-3.5 px-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Our App Portfolio
                  </span>
                  <span className="text-xs font-medium text-primary">
                    {allApps.length} Applications
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {allApps.map((app) => (
                    <Link
                      key={app.slug}
                      href={`/apps/${app.slug}`}
                      className="group flex items-start gap-3 rounded-2xl border border-border/80 bg-card p-3 transition-all hover:border-primary/35 hover:shadow-md"
                    >
                      <AppIconTile
                        iconKey={app.iconKey}
                        accentGradient={app.accentGradient}
                        name={app.name}
                        iconImage={app.iconImage}
                        size="sm"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <h2 className="truncate text-xs sm:text-[13px] font-semibold text-foreground group-hover:text-primary transition-colors">
                            {app.name}
                          </h2>
                          <ArrowRight className="h-3 w-3 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary shrink-0" />
                        </div>
                        <p className="truncate text-[11px] text-muted-foreground mt-0.5">
                          {app.category}
                        </p>
                        <div className="mt-1.5">
                          <AvailabilityBadge
                            availability={app.availability}
                            hasStoreLink={Boolean(app.playStoreUrl)}
                            className="py-0.5 px-1.5 text-[10px]"
                          />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SHORT COMPANY INTRODUCTION */}
      <section className="py-20 md:py-24 bg-muted/30 border-b border-border/60">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                Who We Are
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
                Thoughtful software built to respect your time.
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-base sm:text-lg leading-relaxed text-muted-foreground">
              <p>
                <strong className="font-semibold text-foreground">
                  {siteConfig.name}
                </strong>{" "}
                is a mobile application publishing studio focused on building
                dependable everyday tools for Android. Rather than chasing noisy
                trends, we invest in practical software categories that people
                rely on every single week.
              </p>
              <p>
                Starting with{" "}
                <Link
                  href="/apps/calculator-pro"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Calculator Pro
                </Link>{" "}
                and expanding into document management and career readiness,
                every application we publish follows the same standard: clean
                visual craft, transparent privacy practices, and zero
                unnecessary friction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED APPLICATIONS */}
      <section id="featured-apps" className="py-20 md:py-28 scroll-mt-20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                Featured Portfolio
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Featured Applications
              </h2>
            </div>
            <p className="text-base text-muted-foreground max-w-md">
              Discover the core applications in our suite, each built with a
              clear purpose and dedicated support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredApps.map((app, index) => (
              <motion.div
                key={app.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex"
              >
                <AppCard app={app} variant="featured" className="w-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXPLORE ALL APPLICATIONS */}
      <section
        id="all-apps"
        className="py-20 md:py-28 bg-muted/30 border-y border-border/60 scroll-mt-20"
      >
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                Directory
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Explore All Applications
              </h2>
            </div>
            <Link
              href="/apps"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              Open full directory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <AppCatalogGrid apps={allApps} categories={categories} />
        </div>
      </section>

      {/* 5. WHY CHOOSE OUR APPLICATIONS */}
      <section id="why-choose-us" className="py-20 md:py-28 scroll-mt-20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Our Standards
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
              Why choose our applications
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground">
              Everyday utility apps should feel calm, fast, and trustworthy—not
              overloaded with trackers or visual clutter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary mb-5">
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR INNOVATION AND DEVELOPMENT APPROACH */}
      <section
        id="innovation"
        className="py-20 md:py-28 bg-primary text-primary-foreground scroll-mt-20"
      >
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground/90 mb-4">
                <Cpu className="h-3.5 w-3.5" />
                <span>How We Build</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Our innovation and development approach
              </h2>
              <p className="text-base sm:text-lg text-primary-foreground/80">
                From initial concept to long-term maintenance, we apply a
                disciplined product engineering process to every release.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {innovationSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xs"
              >
                <span className="inline-block font-mono text-xs font-semibold tracking-widest text-primary-foreground/70 mb-4">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-semibold mb-2.5">{item.title}</h3>
                <p className="text-sm leading-relaxed text-primary-foreground/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT AND SUPPORT */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-3xl border border-border bg-muted/40 p-8 sm:p-12 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                Contact & Support
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
                Questions, feedback, or support?
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Whether you need help with Calculator Pro, want to report an
                issue, or have an idea for an upcoming release, our support team
                is ready to help.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 shrink-0">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "h-12 w-full sm:w-auto rounded-xl px-7 text-base font-medium"
                )}
              >
                Visit Support Center
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <a
                href={`mailto:${siteConfig.contact.supportEmail}`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 w-full sm:w-auto rounded-xl px-7 text-base font-medium bg-background"
                )}
              >
                <Mail className="mr-2 h-4 w-4" />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
