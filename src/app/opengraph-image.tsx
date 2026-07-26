import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Veyz · Consultant IA pour PME — Evan Gouillard · Gard, Occitanie";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          backgroundImage:
            "radial-gradient(900px 500px at 78% 12%, rgba(79,70,229,0.10), transparent 60%)",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "1px solid rgba(79,70,229,0.35)",
              backgroundColor: "rgba(79,70,229,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#4F46E5",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            V
          </div>
          <div style={{ color: "#0F172A", fontSize: 34, fontWeight: 600 }}>
            Veyz
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              color: "#4F46E5",
              fontSize: 26,
              letterSpacing: 2,
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Consultant IA pour PME
          </div>
          <div
            style={{
              color: "#0F172A",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: 1010,
            }}
          >
            L&apos;IA qui vous fait gagner du temps et de l&apos;argent.
          </div>
        </div>

        <div style={{ color: "#475569", fontSize: 24 }}>
          Evan Gouillard · Audit gratuit — Gard, Occitanie
        </div>
      </div>
    ),
    { ...size },
  );
}
