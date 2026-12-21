"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  PORTFOLIO,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/data/portfolio";
import styles from "./SelectedWork.module.css";

export function SelectedWork() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );

  const visibleProjects =
    activeCategory === "All"
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <div className={styles.headerRow}>
          <div className={`section-header ${styles.sectionHeader}`}>
            <p className="section-eyebrow">Selected Case Studies</p>
            <h2 id="work-heading" className="section-title">
              Shipped interfaces with measurable outcomes.
            </h2>
            <p className="section-description">
              Each project walks through real component architecture, state
              management patterns, REST API workflows, and production outcomes.
            </p>
          </div>

          <div
            className={styles.filters}
            role="group"
            aria-label="Filter projects by discipline"
          >
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={styles.filterBtn}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                id={`filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {visibleProjects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={styles.card}
              id={`project-card-${project.slug}`}
            >
              <div className={styles.imageWrap}>
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 820px) 100vw, 540px"
                  className={styles.image}
                  priority={index < 2}
                />
              </div>

              <div className={styles.body}>
                <div className={styles.topMeta}>
                  <span className={styles.category}>{project.category}</span>
                  <span>
                    {project.company} · {project.year}
                  </span>
                </div>

                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.summary}>{project.summary}</p>

                <div className={styles.stack}>
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className={styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={styles.cardFooter}>
                  <span className={styles.metric}>{project.headlineMetric}</span>
                  <span className={styles.readMore}>
                    Case Study <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
