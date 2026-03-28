import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#FAF9F7",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 100px",
          fontFamily: "Georgia, 'Times New Roman', serif",
        }}
      >
        {/* Coral accent bar */}
        <div
          style={{
            width: 48,
            height: 4,
            background: "#D85A30",
            borderRadius: 2,
            marginBottom: 40,
          }}
        />

        {/* Label */}
        <p
          style={{
            fontSize: 16,
            letterSpacing: "0.15em",
            color: "#888780",
            textTransform: "uppercase",
            fontFamily: "system-ui, sans-serif",
            fontWeight: 500,
            marginBottom: 20,
          }}
        >
          Software Engineer · MS CS @ Stevens
        </p>

        {/* Name */}
        <h1
          style={{
            fontSize: 80,
            fontWeight: 400,
            color: "#2C2C2A",
            lineHeight: 1.05,
            margin: 0,
          }}
        >
          Luis Ortega
        </h1>

        {/* Tagline */}
        <p
          style={{
            fontSize: 32,
            color: "#888780",
            fontFamily: "system-ui, sans-serif",
            fontWeight: 400,
            marginTop: 20,
          }}
        >
          Building things that{" "}
          <span style={{ color: "#D85A30", fontStyle: "italic" }}>matter.</span>
        </p>

        {/* URL */}
        <p
          style={{
            position: "absolute",
            bottom: 60,
            right: 100,
            fontSize: 16,
            color: "#B4B2A9",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          luisortega.dev
        </p>
      </div>
    ),
    { ...size }
  );
}
