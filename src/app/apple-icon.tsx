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
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F2F1EB",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 92,
            fontWeight: 700,
            color: "#171A18",
            lineHeight: 1,
          }}
        >
          S
        </div>
        <div
          style={{
            display: "flex",
            width: 64,
            height: 1,
            backgroundColor: "#3155D9",
            marginTop: 10,
          }}
        />
        <div
          style={{
            display: "flex",
            width: 44,
            height: 1,
            backgroundColor: "#171A18",
            marginTop: 6,
            opacity: 0.5,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
