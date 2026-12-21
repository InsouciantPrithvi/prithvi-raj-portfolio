import { ImageResponse } from "next/og";
import { PORTFOLIO } from "@/data/portfolio";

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
          padding: "72px 80px",
          backgroundColor: "#faf9f6",
          color: "#111110",
          fontFamily: "system-ui, -apple-system, sans-serif",
          borderTop: "8px solid #1b4fd8",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "8px",
                backgroundColor: "#111110",
                color: "#faf9f6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              {PORTFOLIO.profile.initials}
            </div>
            <span style={{ fontSize: "26px", fontWeight: 700 }}>
              {PORTFOLIO.profile.fullName}
            </span>
          </div>
          <span
            style={{
              fontSize: "20px",
              color: "#1b4fd8",
              fontWeight: 600,
            }}
          >
            {PORTFOLIO.profile.role}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <h1
            style={{
              fontSize: "64px",
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              fontWeight: 700,
              margin: 0,
            }}
          >
            {PORTFOLIO.profile.headline}
          </h1>
          <p
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#4f4e4a",
              margin: 0,
            }}
          >
            React.js · Next.js · Redux · JavaScript (ES6+) · TypeScript · REST APIs
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #e4e1d9",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#6c6a64",
          }}
        >
          <span>{PORTFOLIO.profile.location}</span>
          <span style={{ color: "#111110", fontWeight: 600 }}>
            {PORTFOLIO.siteUrl.replace(/^https?:\/\//, "")}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
