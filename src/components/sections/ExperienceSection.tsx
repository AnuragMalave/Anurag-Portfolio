import { experience } from "@/lib/projects";
import { profile } from "@/lib/profile";
import SectionLabel from "./SectionLabel";
import styles from "./ExperienceSection.module.css";

export default function ExperienceSection() {
  return (
      <section id="experience" className={styles.section}>
        <div className={`section-inner ${styles.inner}`}>
          <SectionLabel n="03" text="Experience" />
          <div className="section-grid">
            <div />
            <div className={styles.content}>
              <div data-sr="true" data-sr-delay="150">
                <h2 className={`display-h ${styles.heading}`}>
                  <span className="line-clip">
                    <span className="line-clip-inner">{profile.experience} of designing for people.</span>
                  </span>
                </h2>
              </div>
              <div data-sr="true" data-sr-delay="650">
                <p className="prose">Designing intuitive experiences for AI-based products, with human judgment and feedback built into the workflow.</p>
              </div>
              <div data-sr="true" data-sr-delay="700" className={styles.list}>
                {experience.map((e, i) => (
                  <div
                    key={`${e.company}-${i}`}
                    className={styles.row}
                  >
                    <div className={styles.details}>
                      <span
                        className={styles.company}
                      >
                        {e.company}
                      </span>
                      <span className={styles.meta}>{e.meta}</span>
                    </div>
                    <span className={`${styles.meta} ${styles.date}`}>
                      {e.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
