import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getAllApps, getAppBySlug } from "@/data/apps";

export function generateStaticParams() {
  return getAllApps().map((app) => ({
    slug: app.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    return { title: "Privacy Policy Not Found" };
  }

  return {
    title: `Privacy Policy — ${app.name}`,
    description: `Privacy Policy for ${app.name}, published by ${siteConfig.name}.`,
    alternates: {
      canonical: `/apps/${app.slug}/privacy-policy`,
    },
  };
}

export default async function AppPrivacyPolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 py-14 md:py-20">
      <Link
        href={`/apps/${app.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {app.name}
      </Link>

      <div className="mb-10 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
          Privacy Policy
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
          {app.name} Privacy Policy
        </h1>
        <p className="text-sm text-muted-foreground">
          Last Updated: {app.privacyPolicy.lastUpdated} • Published by{" "}
          {siteConfig.name}
        </p>
      </div>

      <div className="space-y-8 text-base leading-relaxed text-foreground/90">
        <p>{app.privacyPolicy.intro}</p>

        {app.privacyPolicy.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-muted-foreground">
                {paragraph}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {!app.privacyPolicy.sections.some((s) =>
          /contact/i.test(s.heading)
        ) && (
          <section className="space-y-3 pt-4 border-t border-border">
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
              Contact Us
            </h2>
            <p className="text-muted-foreground">
              If you have any questions or suggestions about the Privacy Policy
              for {app.name}, please contact us at{" "}
              <a
                href={`mailto:${app.support.email}`}
                className="font-medium text-primary hover:underline"
              >
                {app.support.email}
              </a>
              .
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
