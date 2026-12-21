"use client";

import Link from "next/link";
import { Check, Copy, FileText, Mail, X } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import { useToast } from "./ToastProvider";
import styles from "./RecruiterBriefModal.module.css";

export function RecruiterBriefModal() {
  const { briefOpen, setBriefOpen } = useTheme();
  const { showToast } = useToast();

  if (!briefOpen) return null;

  const copyEmail = () => {
    navigator.clipboard?.writeText(PORTFOLIO.profile.email);
    showToast("Email copied to clipboard");
  };

  return (
    <div
      className={`${styles.backdrop} no-print`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="recruiter-brief-title"
      onClick={() => setBriefOpen(false)}
    >
      <div
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <div>
            <p className={styles.eyebrow}>30-Second Recruiter Brief</p>
            <h2 id="recruiter-brief-title" className={styles.title}>
              {PORTFOLIO.profile.fullName} — {PORTFOLIO.profile.role}
            </h2>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => setBriefOpen(false)}
            aria-label="Close recruiter brief"
            id="brief-close-btn"
          >
            <X size={17} />
          </button>
        </div>

        <div className={styles.metaGrid}>
          <div>
            <p className={styles.metaLabel}>Experience</p>
            <p className={styles.metaValue}>{PORTFOLIO.profile.yearsExperience} production React</p>
          </div>
          <div>
            <p className={styles.metaLabel}>Notice Period</p>
            <p className={styles.metaValue}>{PORTFOLIO.profile.noticePeriod}</p>
          </div>
          <div>
            <p className={styles.metaLabel}>Preferred Setup</p>
            <p className={styles.metaValue}>{PORTFOLIO.profile.preferredLocations}</p>
          </div>
          <div>
            <p className={styles.metaLabel}>Direct Email</p>
            <p className={styles.metaValue}>{PORTFOLIO.profile.email}</p>
          </div>
        </div>

        <div className={styles.body}>
          <p className={styles.pitch}>{PORTFOLIO.recruiterBrief.elevatorPitch}</p>

          <div>
            <p className={styles.subhead}>Key Signals</p>
            <ul className={styles.list}>
              {PORTFOLIO.recruiterBrief.strengths.map((point) => (
                <li key={point} className={styles.listItem}>
                  <Check size={15} className={styles.checkIcon} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={styles.subhead}>Target Roles</p>
            <div className={styles.roleRow}>
              {PORTFOLIO.profile.targetRoles.map((role) => (
                <span key={role} className={styles.roleTag}>
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button type="button" className="btn btn-secondary" onClick={copyEmail}>
            <Copy size={14} aria-hidden="true" />
            <span>Copy Email</span>
          </button>
          <a
            href={`mailto:${PORTFOLIO.profile.email}?subject=Frontend%20Engineering%20Opportunity`}
            className="btn btn-secondary"
          >
            <Mail size={14} aria-hidden="true" />
            <span>Email Directly</span>
          </a>
          <Link
            href="/resume"
            className="btn btn-primary"
            onClick={() => setBriefOpen(false)}
          >
            <FileText size={14} aria-hidden="true" />
            <span>Open Print Resume</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
