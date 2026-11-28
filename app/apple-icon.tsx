import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          borderRadius: 38,
          border: "4px solid rgba(34, 211, 238, 0.32)",
          color: "#fafafa",
          fontFamily: "monospace",
          fontSize: 78,
          fontWeight: 700,
          letterSpacing: "-0.06em",
        }}
      >
        <span>PS</span>
        <span style={{ color: "#22d3ee" }}>.</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
