import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "SoulSort — executive coaching and team workshops on corporate power dynamics";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#1a1714",
          color: "#f4efe6",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#c4b8a8",
            fontFamily: "Helvetica, Arial, sans-serif",
          }}
        >
          SoulSort
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 64, lineHeight: 1.05, maxWidth: 900 }}>
            Executive coaching and team workshops on power at work
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.35,
              color: "#c4b8a8",
              maxWidth: 820,
              fontFamily: "Helvetica, Arial, sans-serif",
            }}
          >
            By Sonja Sefrin (MA Psychology) · Amsterdam
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
