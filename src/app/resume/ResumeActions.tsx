"use client";

import Link from "next/link";
import { ArrowLeft, Copy, Download, Printer } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useToast } from "@/components/ToastProvider";
import styles from "./page.module.css";

export function ResumeActions() {
  const { showToast } = useToast();

  const handlePrint = () => {
    window.print();
  };

  const handleCopyUrl = () => {
    navigator.clipboard?.writeText(`${window.location.origin}/resume`);
    showToast("Resume link copied to clipboard");
  };

  return (
    <div className={`${styles.toolbar} no-print`}>
      <Link href="/" className="btn btn-ghost">
        <ArrowLeft size={15} aria-hidden="true" />
        <span>Back to Portfolio</span>
      </Link>

      <div className={styles.toolbarActions}>
        <button type="button" className="btn btn-secondary" onClick={handleCopyUrl}>
          <Copy size={14} aria-hidden="true" />
          <span>Copy Link</span>
        </button>
        <a
          href={PORTFOLIO.profile.resumePdfUrl}
          download="Prithvi_Raj_Resume.pdf"
          className="btn btn-secondary"
        >
          <Download size={14} aria-hidden="true" />
          <span>Download Original PDF</span>
        </a>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handlePrint}
          id="resume-print-btn"
        >
          <Printer size={14} aria-hidden="true" />
          <span>Print / Save as PDF</span>
        </button>
      </div>
    </div>
  );
}
