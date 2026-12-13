import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "ROOTSIGHT — We make Investigation autonomous";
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
          backgroundColor: "#401d11",
          color: "#FFFFFF",
          padding: "72px",
          border: "1px solid rgba(255,255,255,0.16)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.25em",
            color: "#ffa21b",
          }}
        >
          <span>ROOTSIGHT / INDIA</span>
          <span>STARTUP INDIA REGISTERED</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            WE MAKE INVESTIGATION AUTONOMOUS
          </div>
          <div style={{ fontSize: 28, color: "#eee9e5" }}>
            From app traffic to money trails
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            color: "#ffa21b",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 24,
          }}
        >
          <span>JAGATPURA, JAIPUR</span>
          <span>rootsight.in</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
