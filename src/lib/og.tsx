import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

/** Shared OpenGraph card used by the home page and every case study. */
export function ogCard({ eyebrow, title, subtitle, tags = [] }: { eyebrow: string; title: string; subtitle: string; tags?: string[] }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0b0d10 0%, #0f2a28 100%)",
          color: "#ececee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#2dd4bf", letterSpacing: 4, textTransform: "uppercase" }}>{eyebrow}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 30, color: "#a1a1aa", lineHeight: 1.4 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {tags.slice(0, 5).map((t) => (
              <div key={t} style={{ display: "flex", padding: "8px 16px", border: "1px solid #262b33", borderRadius: 8, fontSize: 22, color: "#a1a1aa" }}>
                {t}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 26 }}>{site.name}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
