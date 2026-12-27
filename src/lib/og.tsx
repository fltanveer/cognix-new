import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Shared 1200×630 share card. Lanes motif matches the root opengraph-image. */
export function ogImage({ kicker, title, subtitle }: { kicker: string; title: string; subtitle: string }) {
  const lanes = Array.from({ length: 11 }, (_, i) => i);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#10120d", color: "#eef1e8", padding: 72, position: "relative" }}>
        {lanes.map((i) => (
          <div key={i} style={{ position: "absolute", left: 520, right: 0, top: 48 + i * 22, height: 1, background: i === 7 ? "#c9f31d" : "rgba(238,241,232,0.14)" }} />
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#c9f31d" }} />
          Cognixlab
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 24, letterSpacing: 1.4, textTransform: "uppercase", color: "#c9f31d", marginBottom: 18 }}>{kicker}</div>
          <div style={{ fontSize: title.length > 42 ? 56 : 68, lineHeight: 1.05, letterSpacing: -2, maxWidth: 920 }}>{title}</div>
          <div style={{ marginTop: 28, fontSize: 28, color: "rgba(238,241,232,0.66)", maxWidth: 860 }}>{subtitle}</div>
        </div>
      </div>
    ),
    ogSize
  );
}
