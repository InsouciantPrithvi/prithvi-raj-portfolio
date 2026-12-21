import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Code2, ExternalLink } from "lucide-react";
import { PORTFOLIO, type ProjectItem } from "@/data/portfolio";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PORTFOLIO.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO.projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${PORTFOLIO.profile.fullName}`,
      description: project.summary,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = PORTFOLIO.projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project: ProjectItem = PORTFOLIO.projects[index];
  const nextProject = PORTFOLIO.projects[(index + 1) % PORTFOLIO.projects.length];

  return (
    <article className={styles.article}>
      <div className="container">
        <Link href="/#work" className={styles.backLink}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to Case Studies</span>
        </Link>

        <header className={styles.hero}>
          <p className={styles.eyebrow}>
            {project.category} · {project.year}
          </p>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.subtitle}>{project.subtitle}</p>
        </header>

        <div className={styles.metaGrid}>
          <div>
            <p className={styles.metaLabel}>Role</p>
            <p className={styles.metaValue}>{project.role}</p>
          </div>
          <div>
            <p className={styles.metaLabel}>Company</p>
            <p className={styles.metaValue}>{project.company}</p>
          </div>
          <div>
            <p className={styles.metaLabel}>Timeline</p>
            <p className={styles.metaValue}>{project.duration}</p>
          </div>
          <div>
            <p className={styles.metaLabel}>Headline Outcome</p>
            <p className={styles.metaValue}>{project.headlineMetric}</p>
          </div>
        </div>

        <div className={styles.actionRow}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span>Live Reference</span>
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Code2 size={14} aria-hidden="true" />
              <span>Source Code</span>
            </a>
          )}
        </div>

        <div className={styles.coverWrap}>
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 1120px) 100vw, 1040px"
            className={styles.coverImage}
            priority
          />
        </div>

        <div className={styles.metricsBar} aria-label="Project highlights">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className={styles.metricValue}>{metric.value}</p>
              <p className={styles.metricLabel}>{metric.label}</p>
              <p className={styles.metricDetail}>{metric.detail}</p>
            </div>
          ))}
        </div>

        <div className={styles.contentGrid}>
          <div className={styles.prose}>
            <section className={styles.block}>
              <h2>The Challenge</h2>
              <p>{project.challenge}</p>
            </section>

            <section className={styles.block}>
              <h2>Approach &amp; Execution</h2>
              <ul className={styles.bulletList}>
                {project.approach.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </section>

            <section className={styles.block}>
              <h2>Architecture Notes</h2>
              <ul className={styles.bulletList}>
                {project.architectureNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>

            <section className={styles.block}>
              <h2>Engineering Snippet</h2>
              <div className={styles.codeBox}>
                <div className={styles.codeHeader}>
                  <span>{project.codeSnippet.title}</span>
                  <span>{project.codeSnippet.language}</span>
                </div>
                <pre className={styles.codePre}>
                  <code>{project.codeSnippet.code}</code>
                </pre>
              </div>
              <p className={styles.codeCaption}>{project.codeSnippet.caption}</p>
            </section>

            <section className={styles.block}>
              <h2>Key Trade-off</h2>
              <p>{project.tradeoffs}</p>
            </section>
          </div>

          <aside className={styles.sidebar} aria-label="Project scorecard and stack">
            <div>
              <p className={styles.sideTitle}>Engineering Focus</p>
              <p className={styles.scoreBadge}>{project.accessibilityScore}</p>
              <p className={styles.scoreBadge}>{project.performanceScore}</p>
            </div>

            <div>
              <p className={styles.sideTitle}>Tech Stack</p>
              <div className={styles.stackWrap}>
                {project.stack.map((tech) => (
                  <span key={tech} className={styles.stackTag}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className={styles.sideTitle}>Hiring Context</p>
              <p style={{ fontSize: "0.86rem", color: "var(--ink-secondary)", lineHeight: 1.55 }}>
                Want to walk through the architecture live in a technical screen?
              </p>
              <Link
                href="/#contact"
                className="btn btn-secondary"
                style={{ width: "100%", marginTop: "0.75rem" }}
              >
                Schedule a Chat
              </Link>
            </div>
          </aside>
        </div>

        <nav className={styles.nextSection} aria-label="Next case study">
          <div>
            <p className={styles.nextLabel}>Next Case Study</p>
            <p className={styles.nextTitle}>{nextProject.title}</p>
          </div>
          <Link href={`/projects/${nextProject.slug}`} className="btn btn-dark">
            <span>Read Next</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </article>
  );
}
