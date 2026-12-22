import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getAllApps, getAppBySlug, getRelatedApps } from "@/data/apps";
import { AppDetailClient } from "@/components/app-detail-client";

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
    return {
      title: "Application Not Found",
    };
  }

  return {
    title: app.seo.title,
    description: app.seo.description,
    keywords: app.seo.keywords,
    alternates: {
      canonical: `/apps/${app.slug}`,
    },
    openGraph: {
      title: `${app.name} — ${app.tagline}`,
      description: app.seo.description,
      url: `${siteConfig.url}/apps/${app.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${app.name} — ${app.tagline}`,
      description: app.seo.description,
    },
  };
}

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  const relatedApps = getRelatedApps(app.slug).map((rel) => ({
    slug: rel.slug,
    name: rel.name,
    category: rel.category,
    shortDescription: rel.shortDescription,
    availability: rel.availability,
    iconKey: rel.iconKey,
    iconImage: rel.iconImage,
    accentGradient: rel.accentGradient,
    highlights: rel.highlights,
    playStoreUrl: rel.playStoreUrl,
  }));

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    operatingSystem: "Android",
    applicationCategory: app.category,
    description: app.longDescription,
    url: `${siteConfig.url}/apps/${app.slug}`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    ...(app.version ? { softwareVersion: app.version } : {}),
    ...(app.releaseDate ? { datePublished: app.releaseDate } : {}),
    ...(app.playStoreUrl ? { downloadUrl: app.playStoreUrl } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <AppDetailClient app={app} relatedApps={relatedApps} />
    </>
  );
}
