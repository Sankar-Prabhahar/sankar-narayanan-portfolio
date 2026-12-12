import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "Sankara Narayanan — AI, Computational Physics & Robotics";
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
          backgroundColor: "#F2F1EB",
          color: "#171A18",
          padding: "64px 72px",
          border: "1px solid rgba(23, 26, 24, 0.14)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.14em",
            color: "#777A73",
          }}
        >
          <span>{siteConfig.wordmark} / FIELD &amp; REALITY</span>
          <span>INDIA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 64,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#171A18",
              maxWidth: "920px",
            }}
          >
            <span>I build systems that have to work</span>
            <span style={{ color: "#3155D9", fontStyle: "italic" }}>
              beyond the screen.
            </span>
          </div>
          <div style={{ fontSize: 24, color: "#5B5E58", maxWidth: "780px" }}>
            Sankara Narayanan — AI, Computational Physics, Robotics &amp; Practical Engineering
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(23, 26, 24, 0.14)",
            paddingTop: 24,
            fontSize: 18,
            color: "#777A73",
          }}
        >
          <span>Selected Work · Research · Case Studies</span>
          <span style={{ color: "#3155D9" }}>FIELD / REALITY</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
