import { ImageResponse } from "next/og";
import { PORTFOLIO } from "@/data/portfolio";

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
          backgroundColor: "#111110",
          color: "#faf9f6",
          borderRadius: "6px",
          fontSize: "14px",
          fontWeight: 700,
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {PORTFOLIO.profile.initials}
      </div>
    ),
    { ...size }
  );
}
