"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bug,
  CheckCircle2,
  Info,
  Lightbulb,
  Mail,
  Shield,
  XCircle,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { availabilityConfig, type AppItem } from "@/data/apps";
import { hasVerifiedPlayStoreUrl } from "@/data/app-assets";
import { AppIconTile, FeatureIcon } from "@/components/app-icon";
import { AvailabilityBadge } from "@/components/availability-badge";
import { GooglePlayButton } from "@/components/google-play-button";
import { AppCard, type AppCardData } from "@/components/app-card";
import { AppPromoBanner } from "@/components/app-promo-banner";
import { AppScreenshotGallery } from "@/components/app-screenshot-gallery";

export function AppDetailClient({
  app,
  relatedApps,
}: {
  app: AppItem;
  relatedApps: AppCardData[];
}) {
  const statusInfo = availabilityConfig[app.availability];
  const hasVerifiedStoreLink = hasVerifiedPlayStoreUrl(app.googlePlay);

  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border/70 bg-background">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(15,37,87,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(96,165,250,0.12),transparent_70%)]"
        />
        <div className="container relative mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-16 md:pt-14 md:pb-24">
          <Link
            href="/apps"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            All Applications
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {app.category}
                </span>
                <span className="text-muted-foreground/40">•</span>
                <AvailabilityBadge
                  availability={app.availability}
                  hasStoreLink={hasVerifiedStoreLink}
                />
                {app.badgeText && (
                  <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {app.badgeText}
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 mb-6">
                <AppIconTile
                  iconKey={app.iconKey}
                  accentGradient={app.accentGradient}
                  name={app.name}
                  iconImage={app.iconImage}
                  size="lg"
                />
                <div>
                  <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-tight">
                    {app.name}
                  </h1>
                  <p className="text-base sm:text-lg font-medium text-primary mt-1">
                    {app.tagline}
                  </p>
                </div>
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-2xl mb-8">
                {app.longDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <GooglePlayButton app={app} />
                <Link
                  href={`/apps/${app.slug}/privacy-policy`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-12 rounded-xl px-5 text-sm font-medium"
                  )}
                >
                  <Shield className="mr-2 h-4 w-4 text-primary" />
                  Privacy Policy
                </Link>
              </div>

              {!hasVerifiedStoreLink && (
                <p className="mt-4 flex items-start gap-2 text-xs text-muted-foreground max-w-xl">
                  <Info className="h-4 w-4 shrink-0 mt-0.5 text-primary/70" />
                  <span>{statusInfo.statusNote}</span>
                </p>
              )}
            </div>

            {/* Quick Facts Card */}
            <div className="lg:col-span-4">
              <Card className="p-6 rounded-2xl border-border/90 bg-muted/35 shadow-sm">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                  Application Details
                </h2>
                <dl className="space-y-3.5 text-sm">
                  <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-3">
                    <dt className="text-muted-foreground">Category</dt>
                    <dd className="font-medium text-foreground">
                      {app.category}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-3">
                    <dt className="text-muted-foreground">Platform</dt>
                    <dd className="font-medium text-foreground">Android</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-3">
                    <dt className="text-muted-foreground">Status</dt>
                    <dd className="font-medium text-foreground text-right">
                      {app.availability === "available" && !hasVerifiedStoreLink
                        ? "Android App (Link Pending)"
                        : statusInfo.shortLabel}
                    </dd>
                  </div>
                  {app.version && (
                    <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-3">
                      <dt className="text-muted-foreground">Version</dt>
                      <dd className="font-mono text-xs font-medium text-foreground">
                        {app.version}
                      </dd>
                    </div>
                  )}
                  {app.releaseDate && (
                    <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-3">
                      <dt className="text-muted-foreground">Release Date</dt>
                      <dd className="font-medium text-foreground">
                        {app.releaseDate}
                      </dd>
                    </div>
                  )}
                  {app.orientation && (
                    <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-3">
                      <dt className="text-muted-foreground">Orientation</dt>
                      <dd className="font-medium text-foreground capitalize">
                        {app.orientation}
                      </dd>
                    </div>
                  )}
                  {app.gameEngine && (
                    <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-3">
                      <dt className="text-muted-foreground">Engine</dt>
                      <dd className="font-medium text-foreground">
                        {app.gameEngine}
                      </dd>
                    </div>
                  )}
                  {app.release?.minAndroid && (
                    <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-3">
                      <dt className="text-muted-foreground">Requires</dt>
                      <dd className="font-medium text-foreground">
                        {app.release.minAndroid}
                      </dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">Privacy Policy</dt>
                    <dd>
                      <Link
                        href={`/apps/${app.slug}/privacy-policy`}
                        className="font-medium text-primary hover:underline"
                      >
                        Read Policy
                      </Link>
                    </dd>
                  </div>
                </dl>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROMOTIONAL GRAPHIC & SCREENSHOTS SECTION */}
      <section className="py-16 md:py-20 bg-muted/25 border-b border-border/60">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <AppPromoBanner graphic={app.featureGraphic} />

          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                {app.orientation === "landscape"
                  ? "Landscape Gameplay Preview"
                  : "Visual Preview"}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {app.orientation === "landscape"
                  ? "Gameplay Screenshots"
                  : "App Screenshots"}
              </h2>
            </div>
            {app.orientation === "landscape" && (
              <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                Widescreen Landscape (16:9)
              </span>
            )}
          </div>

          <AppScreenshotGallery
            appName={app.name}
            screenshots={app.screenshots}
            orientation={app.orientation}
          />
        </div>
      </section>

      {/* MAIN FEATURES SECTION */}
      <section id="features" className="py-16 md:py-24 scroll-mt-20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
              Main Features
            </h2>
            <p className="text-base text-muted-foreground">
              Everything designed into {app.name} to make daily use clear, fast,
              and dependable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {app.features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <Card className="p-6 h-full rounded-2xl border-border/90 bg-card hover:border-primary/30 hover:shadow-md transition-all">
                  <div className="h-11 w-11 rounded-xl bg-primary/8 flex items-center justify-center mb-4 text-primary">
                    <FeatureIcon iconKey={feature.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-1.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OPTIONAL COMPARISON SECTION (e.g., Calculator Pro) */}
      {app.comparison && (
        <section className="py-16 md:py-24 bg-muted/30 border-y border-border/60">
          <div className="container mx-auto max-w-5xl px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
                {app.comparison.title}
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                {app.comparison.subtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-7 sm:p-8 rounded-2xl border-destructive/20 bg-destructive/[0.03]">
                <h3 className="text-xl font-bold mb-6 text-destructive">
                  {app.comparison.competitorLabel}
                </h3>
                <ul className="space-y-3.5">
                  {app.comparison.competitorPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-center text-sm sm:text-base text-muted-foreground"
                    >
                      <XCircle className="h-5 w-5 text-destructive mr-3 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-7 sm:p-8 rounded-2xl border-primary/25 bg-primary/[0.03] relative overflow-hidden ring-1 ring-primary/15 shadow-lg shadow-primary/5">
                {app.comparison.ourBadge && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-xs font-bold tracking-wider rounded-bl-xl">
                    {app.comparison.ourBadge}
                  </div>
                )}
                <h3 className="text-xl font-bold mb-6 text-primary">
                  {app.comparison.ourLabel}
                </h3>
                <ul className="space-y-3.5">
                  {app.comparison.ourPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-center text-sm sm:text-base text-foreground font-medium"
                    >
                      <CheckCircle2 className="h-5 w-5 text-primary mr-3 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* FAQ SECTION */}
      <section id="faq" className="py-16 md:py-24 scroll-mt-20">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              Answers
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="rounded-2xl border border-border bg-card px-6 py-2">
            <Accordion className="w-full">
              {app.faqs.map((faq, idx) => (
                <AccordionItem key={faq.question} value={`faq-${idx}`}>
                  <AccordionTrigger className="text-base font-medium py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm sm:text-base leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* DEDICATED SUPPORT & PRIVACY SECTION */}
      <section
        id="support"
        className="py-16 md:py-20 bg-muted/30 border-y border-border/60"
      >
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-7 rounded-2xl border-border bg-card">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary mb-4">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Dedicated Support for {app.name}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground mb-5">
                {app.support.note}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${app.support.email}?subject=${encodeURIComponent(`${app.name} Support`)}`}
                  className={cn(
                    buttonVariants({ variant: "default", size: "sm" }),
                    "h-9 rounded-lg px-4"
                  )}
                >
                  <Mail className="mr-1.5 h-3.5 w-3.5" />
                  Email Support
                </a>
                {app.support.bugsEmail && (
                  <a
                    href={`mailto:${app.support.bugsEmail}?subject=${encodeURIComponent(`${app.name} Bug Report`)}`}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "h-9 rounded-lg px-4"
                    )}
                  >
                    <Bug className="mr-1.5 h-3.5 w-3.5" />
                    Report Bug
                  </a>
                )}
                {app.support.featuresEmail && (
                  <a
                    href={`mailto:${app.support.featuresEmail}?subject=${encodeURIComponent(`${app.name} Feature Request`)}`}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "h-9 rounded-lg px-4"
                    )}
                  >
                    <Lightbulb className="mr-1.5 h-3.5 w-3.5" />
                    Suggest Feature
                  </a>
                )}
              </div>
            </Card>

            <Card className="p-7 rounded-2xl border-border bg-card">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary mb-4">
                <Shield className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Privacy & Transparency
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground mb-5">
                {app.privacyPolicy.intro}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/apps/${app.slug}/privacy-policy`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "h-9 rounded-lg px-4"
                  )}
                >
                  Read {app.name} Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="text-xs font-medium text-muted-foreground hover:text-primary hover:underline"
                >
                  Terms & Conditions
                </Link>
                <Link
                  href="/disclaimer"
                  className="text-xs font-medium text-muted-foreground hover:text-primary hover:underline"
                >
                  Disclaimer
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* OPTIONAL BOTTOM CTA */}
      {app.cta && (
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto max-w-4xl px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              {app.cta.heading}
            </h2>
            <p className="text-base sm:text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              {app.cta.description}
            </p>
            <GooglePlayButton
              app={app}
              label={app.cta.buttonLabel}
              variant="inverted"
            />
          </div>
        </section>
      )}

      {/* RELATED APPLICATIONS */}
      {relatedApps.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                  More from our studio
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Related Applications
                </h2>
              </div>
              <Link
                href="/apps"
                className="text-sm font-semibold text-primary hover:underline underline-offset-4"
              >
                View all apps
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedApps.map((relApp) => (
                <AppCard key={relApp.slug} app={relApp} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
