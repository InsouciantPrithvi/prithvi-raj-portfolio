"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Copy, UserCheck } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import { useToast } from "./ToastProvider";
import styles from "./Hero.module.css";

export function Hero() {
  const { setBriefOpen } = useTheme();
  const { showToast } = useToast();

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PORTFOLIO.profile.email);
    showToast(`Copied ${PORTFOLIO.profile.email}`);
  };

  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.metaRow}>
            <span className={styles.metaStrong}>{PORTFOLIO.profile.role}</span>
            <span className={styles.metaSep} aria-hidden="true">/</span>
            <span>{PORTFOLIO.profile.yearsExperience} Experience</span>
            <span className={styles.metaSep} aria-hidden="true">/</span>
            <span>{PORTFOLIO.profile.location}</span>
          </div>

          <h1 className={styles.title}>{PORTFOLIO.profile.headline}</h1>

          <p className={styles.subtitle}>{PORTFOLIO.profile.subheadline}</p>

          <div className={styles.actions}>
            <Link href="/#work" className="btn btn-primary" id="hero-work-cta">
              <span>Explore Case Studies</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setBriefOpen(true)}
              id="hero-brief-cta"
            >
              <UserCheck size={15} aria-hidden="true" />
              <span>30-Sec Recruiter Brief</span>
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleCopyEmail}
              id="hero-copy-email-btn"
            >
              <Copy size={14} aria-hidden="true" />
              <span>Copy Email</span>
            </button>
          </div>

          <div className={styles.availability}>
            <span>{PORTFOLIO.profile.availability}</span>
            <span className={styles.socialLinks}>
              <a
                href={PORTFOLIO.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={PORTFOLIO.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <Link href="/resume" className={styles.socialLink}>
                Resume PDF <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </span>
          </div>
        </div>

        <div className={styles.impactStrip} aria-label="Career impact metrics">
          {PORTFOLIO.impactHighlights.map((item) => (
            <div key={item.label} className={styles.metricItem}>
              <span className={styles.metricValue}>{item.value}</span>
              <span className={styles.metricLabel}>{item.label}</span>
              <span className={styles.metricDetail}>{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
