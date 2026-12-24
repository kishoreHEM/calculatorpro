import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/config/site";
import { availabilityConfig, getAppBySlug } from "@/data/apps";

export const alt = "Application Preview";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

async function loadPublicImageDataUri(
  relativePublicPath?: string
): Promise<string | null> {
  if (!relativePublicPath) return null;
  try {
    const cleanPath = relativePublicPath.replace(/^\/+/, "");
    const fullPath = join(process.cwd(), "public", cleanPath);
    const buffer = await readFile(fullPath);
    const ext = cleanPath.toLowerCase().endsWith(".png")
      ? "image/png"
      : "image/jpeg";
    return `data:${ext};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  const title = app?.name ?? siteConfig.name;
  const subtitle = app?.tagline ?? siteConfig.tagline;
  const category = app?.category ?? "Mobile Applications";
  const statusLabel = app
    ? app.availability === "available" && !app.playStoreUrl
      ? "Android Application"
      : availabilityConfig[app.availability].label
    : siteConfig.name;

  const iconDataUri = await loadPublicImageDataUri(app?.iconImage);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)",
          color: "#0f172a",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "#0F2557",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "19px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              {siteConfig.shortName}
            </div>
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                color: "#0F2557",
              }}
            >
              {siteConfig.name}
            </span>
          </div>

          <div
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#0F2557",
              background: "#e2e8f0",
              padding: "10px 20px",
              borderRadius: "999px",
            }}
          >
            {category}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "36px",
          }}
        >
          {iconDataUri && (
            <div
              style={{
                width: "160px",
                height: "160px",
                borderRadius: "36px",
                overflow: "hidden",
                display: "flex",
                boxShadow: "0 18px 40px rgba(15, 37, 87, 0.16)",
                border: "2px solid #e2e8f0",
                background: "#ffffff",
                flexShrink: 0,
              }}
            >
              <img
                src={iconDataUri}
                alt={`${title} icon`}
                width={160}
                height={160}
                style={{ width: "160px", height: "160px", objectFit: "cover" }}
              />
            </div>
          )}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              flex: 1,
            }}
          >
            <div
              style={{
                fontSize: "64px",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: "#0F2557",
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: "28px",
                color: "#475569",
                lineHeight: 1.35,
              }}
            >
              {subtitle}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #cbd5e1",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#334155",
          }}
        >
          <span>{statusLabel}</span>
          <span style={{ color: "#0F2557", fontWeight: 600 }}>
            /apps/{slug}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
