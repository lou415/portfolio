import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#FAF9F7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 7,
          border: "1.5px solid #B4B2A9",
        }}
      >
        <span
          style={{
            color: "#D85A30",
            fontSize: 19,
            fontWeight: 700,
            fontFamily: "Georgia, 'Times New Roman', serif",
            lineHeight: 1,
            marginTop: 1,
          }}
        >
          L
        </span>
      </div>
    ),
    { ...size }
  );
}
