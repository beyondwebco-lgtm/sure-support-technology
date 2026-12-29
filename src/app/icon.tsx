import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050505",
          border: "2px solid #0062F1",
          borderRadius: "8px",
          color: "#F8FAFC",
          fontSize: "16px",
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        SS
      </div>
    ),
    { ...size }
  );
}
