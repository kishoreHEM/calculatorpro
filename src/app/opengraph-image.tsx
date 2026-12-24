import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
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
          background: "linear-gradient(135deg, #ffffff 0%, #eef2f9 100%)",
          color: "#0F2557",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "#0F2557",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            {siteConfig.shortName}
          </div>
          <span
            style={{
              fontSize: "28px",
              fontWeight: 700,
              color: "#0F2557",
            }}
          >
            {siteConfig.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              color: "#0F2557",
              maxWidth: "960px",
            }}
          >
            {siteConfig.tagline}
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#475569",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Utilities, productivity, and career applications crafted with
            clarity and respect for user privacy.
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
          <span>
            Calculator Pro • Cam DocScanner • India Govt Jobs Alerts • To Do Pro
            • Tetris Pro • Wipetext • Space Impact X
          </span>
          <span style={{ color: "#0F2557", fontWeight: 600 }}>
            Mobile App Studio
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
