import { PORTFOLIO } from "@/data/portfolio";
import styles from "./SkillsSection.module.css";

export function SkillsSection() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Technical Capabilities</p>
          <h2 id="skills-heading" className="section-title">
            Aligned with what modern UI teams ship in 2026.
          </h2>
          <p className="section-description">
            Organized from daily production React.js, Next.js, and Redux
            delivery through API integration, testing, and CS fundamentals.
          </p>
        </div>

        <div className={styles.grid}>
          {PORTFOLIO.skills.map((group) => (
            <div key={group.category} className={styles.group}>
              <div>
                <h3 className={styles.groupTitle}>{group.category}</h3>
                <p className={styles.groupDesc}>{group.description}</p>
              </div>

              <ul className={styles.list}>
                {group.items.map((skill) => {
                  const badgeClass =
                    skill.level === "Core"
                      ? styles.levelCore
                      : skill.level === "Production"
                      ? styles.levelProduction
                      : styles.levelWorking;
                  return (
                    <li key={skill.name} className={styles.item}>
                      <span className={styles.itemName}>{skill.name}</span>
                      <span className={`${styles.level} ${badgeClass}`}>
                        {skill.level}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
