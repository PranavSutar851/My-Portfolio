import { ImageResponse } from "next/og";

export const alt = "Pranav Sutar — AI & ML Engineer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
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
          background:
            "radial-gradient(circle at 82% 28%, rgba(8, 145, 178, 0.28), transparent 45%), #0a0a0a",
          padding: "64px 72px",
          color: "#f5f5f5",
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
              fontFamily: "monospace",
              fontSize: 30,
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            <span>PS</span>
            <span style={{ color: "#22d3ee" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: "1px solid rgba(103, 232, 249, 0.35)",
              background: "rgba(34, 211, 238, 0.08)",
              padding: "10px 18px",
              borderRadius: 6,
              fontFamily: "monospace",
              fontSize: 16,
              letterSpacing: "0.14em",
              color: "#a5f3fc",
            }}
          >
            OPEN TO AI &amp; GENAI ROLES
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 18,
              letterSpacing: "0.2em",
              color: "#a3a3a3",
            }}
          >
            AI &amp; ML ENGINEER / BUILDER
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 92,
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: "-0.05em",
            }}
          >
            <span style={{ color: "#ffffff" }}>PRANAV</span>
            <span style={{ color: "#737373" }}>SUTAR.</span>
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#d4d4d4",
              marginTop: 8,
            }}
          >
            RAG Pipelines, FastAPI Microservices &amp; Edge ML
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: 24,
            fontFamily: "monospace",
            fontSize: 16,
            color: "#737373",
          }}
        >
          <span>Computer Science (AI &amp; ML) · University of Mumbai</span>
          <span style={{ color: "#22d3ee" }}>Panvel, Maharashtra</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
