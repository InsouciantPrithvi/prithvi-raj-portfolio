import Link from "next/link";
import { PORTFOLIO } from "@/data/portfolio";
import styles from "./Footer.module.css";

export function Footer() {
  const year = PORTFOLIO.profile.resumeUpdated.match(/\d{4}/)?.[0] ?? "2026";

  return (
    <footer className={`${styles.footer} no-print`}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <p className={styles.name}>{PORTFOLIO.profile.fullName}</p>
            <p className={styles.role}>
              {PORTFOLIO.profile.role} · {PORTFOLIO.profile.location}
            </p>
          </div>

          <div className={styles.linksGroup}>
            <div className={styles.col}>
              <span className={styles.colTitle}>Explore</span>
              <Link href="/#work" className={styles.link}>
                Case Studies
              </Link>
              <Link href="/#craft-lab" className={styles.link}>
                Interactive UI Lab
              </Link>
              <Link href="/#experience" className={styles.link}>
                Experience
              </Link>
              <Link href="/resume" className={styles.link}>
                Print Resume (PDF)
              </Link>
            </div>

            <div className={styles.col}>
              <span className={styles.colTitle}>Connect</span>
              <a
                href={`mailto:${PORTFOLIO.profile.email}`}
                className={styles.link}
              >
                Email
              </a>
              <a
                href={PORTFOLIO.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                LinkedIn
              </a>
              <a
                href={PORTFOLIO.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {PORTFOLIO.profile.fullName}. Built with accessibility &amp; performance first.
          </p>
          <p className={styles.spec}>
            Next.js 16 · React 19 · TypeScript · CSS Modules · Ready for Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
