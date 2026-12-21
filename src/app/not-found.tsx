import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section
      className="container"
      style={{
        paddingBlock: "clamp(5rem, 12vw, 9rem)",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "1.25rem",
      }}
    >
      <p className="section-eyebrow">404 — Not Found</p>
      <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700 }}>
        This page moved or doesn’t exist.
      </h1>
      <p style={{ color: "var(--ink-secondary)", maxWidth: 520 }}>
        Head back to the main portfolio to explore case studies, test the
        interactive UI lab, or open the print-ready resume.
      </p>
      <Link href="/" className="btn btn-primary">
        <ArrowLeft size={15} aria-hidden="true" />
        <span>Back to Portfolio</span>
      </Link>
    </section>
  );
}
