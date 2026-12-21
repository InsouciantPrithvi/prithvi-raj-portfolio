import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import styles from "./ExperienceSection.module.css";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Experience</p>
          <h2 id="experience-heading" className="section-title">
            Production React delivery at Digit Insurance &amp; beyond.
          </h2>
          <p className="section-description">
            {PORTFOLIO.profile.yearsExperience} partnering closely with product
            designers and backend leads to deliver maintainable, high-impact web
            software.{" "}
            <Link
              href="/resume"
              style={{
                color: "var(--accent-ink)",
                fontWeight: 550,
                display: "inline-flex",
                alignItems: "center",
                gap: "0.2rem",
              }}
            >
              View full printable resume <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </p>
        </div>

        <div className={styles.timeline}>
          {PORTFOLIO.experience.map((job) => (
            <article key={`${job.company}-${job.period}`} className={styles.row}>
              <div className={styles.meta}>
                <span className={styles.period}>{job.period}</span>
                <span className={styles.location}>{job.location}</span>
              </div>

              <div className={styles.content}>
                <div className={styles.roleLine}>
                  <h3 className={styles.role}>{job.role}</h3>
                  <span className={styles.company}>@ {job.company}</span>
                </div>

                <p className={styles.summary}>{job.summary}</p>

                <ul className={styles.highlights}>
                  {job.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className={styles.stack}>
                  {job.stack.map((tech) => (
                    <span key={tech} className={styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
