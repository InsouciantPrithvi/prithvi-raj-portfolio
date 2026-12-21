import type { Metadata } from "next";
import { PORTFOLIO } from "@/data/portfolio";
import { ResumeActions } from "./ResumeActions";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Resume",
  description: `ATS-friendly printable resume for ${PORTFOLIO.profile.fullName}, ${PORTFOLIO.profile.role}.`,
};

export default function ResumePage() {
  return (
    <div className={styles.wrapper}>
      <div className="container">
        <ResumeActions />

        <article className={styles.sheet} aria-label="Printable Resume">
          <header className={styles.header}>
            <div>
              <h1 className={styles.name}>{PORTFOLIO.profile.fullName}</h1>
              <p className={styles.role}>{PORTFOLIO.profile.role}</p>
            </div>
            <div className={styles.contact}>
              <span>{PORTFOLIO.profile.location}</span>
              <span>{PORTFOLIO.profile.email}</span>
              <span>{PORTFOLIO.profile.phone}</span>
              <span>{PORTFOLIO.profile.linkedin.replace(/^https?:\/\/(www\.)?/, "")}</span>
              <span>{PORTFOLIO.profile.github.replace(/^https?:\/\//, "")}</span>
            </div>
          </header>

          <section className={styles.sectionBlock}>
            <h2 className={styles.heading}>Summary</h2>
            <p className={styles.summary}>{PORTFOLIO.recruiterBrief.elevatorPitch}</p>
          </section>

          <section className={styles.sectionBlock}>
            <h2 className={styles.heading}>Technical Skills</h2>
            <div className={styles.skillsGrid}>
              {PORTFOLIO.skills.map((group) => (
                <p key={group.category} className={styles.skillRow}>
                  <strong>{group.category}:</strong>{" "}
                  {group.items.map((item) => item.name).join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section className={styles.sectionBlock}>
            <h2 className={styles.heading}>Experience</h2>
            {PORTFOLIO.experience.map((job) => (
              <div key={`${job.company}-${job.period}`} className={styles.job}>
                <div className={styles.jobHeader}>
                  <h3 className={styles.jobTitle}>{job.role}</h3>
                  <span className={styles.jobPeriod}>{job.period}</span>
                </div>
                <p className={styles.jobMeta}>
                  {job.company} · {job.location}
                </p>
                <ul className={styles.bullets}>
                  {job.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className={styles.sectionBlock}>
            <h2 className={styles.heading}>Projects</h2>
            {PORTFOLIO.projects.slice(1).map((project) => (
              <div key={project.slug} className={styles.job}>
                <div className={styles.jobHeader}>
                  <h3 className={styles.jobTitle}>{project.title}</h3>
                  <span className={styles.jobPeriod}>{project.stack.slice(0, 3).join(", ")}</span>
                </div>
                <p className={styles.summary}>{project.summary}</p>
              </div>
            ))}
          </section>

          <section className={styles.sectionBlock}>
            <h2 className={styles.heading}>Education</h2>
            {PORTFOLIO.education.map((edu) => (
              <div key={edu.institution} className={styles.job}>
                <div className={styles.jobHeader}>
                  <h3 className={styles.jobTitle}>{edu.degree}</h3>
                  <span className={styles.jobPeriod}>{edu.period}</span>
                </div>
                <p className={styles.jobMeta}>
                  {edu.institution} · {edu.location}
                </p>
                {edu.details && <p className={styles.summary}>{edu.details}</p>}
              </div>
            ))}
          </section>
        </article>
      </div>
    </div>
  );
}
