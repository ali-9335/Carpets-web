import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Dynamically generated Open Graph / Twitter share image.
 * Uses only standard latin characters so no external font download
 * is required at build time. Edit the markup to customise the card.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "72px",
          background: "#faf9f6",
          color: "#1f1f1f",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 20,
            letterSpacing: 14,
            textTransform: "uppercase",
            color: "#b08d57",
            fontFamily: "sans-serif",
          }}
        >
          Handmade Carpets · Est. {siteConfig.meta.foundedYear}
        </div>

        <div style={{ display: "flex", marginTop: 30, fontSize: 132, letterSpacing: 4 }}>
          {siteConfig.name}
        </div>

        <div style={{ display: "flex", marginTop: 20, width: 200, height: 1, background: "#b08d57" }} />

        <div style={{ display: "flex", marginTop: 24, fontSize: 30, color: "#5a4632" }}>
          {siteConfig.tagline}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 16,
            fontSize: 18,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#1f1f1f",
            fontFamily: "sans-serif",
          }}
        >
          Exporting to {siteConfig.meta.countries}+ countries worldwide
        </div>
      </div>
    ),
    { ...size },
  );
}
