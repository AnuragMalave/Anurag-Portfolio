import { profile } from "@/lib/profile";
import SectionLabel from "./SectionLabel";
import styles from "./AboutMeSection.module.css";

export default function AboutMeSection() {
  return (
      <section id="about" className={styles.section}>
        <div className={`section-inner ${styles.inner}`}>
          <SectionLabel n="01" text="About me" />
          <div className="section-grid">
            <div
              data-curtain="true"
              className={styles.portrait}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.avatar}
                alt={profile.name}
                loading="lazy"
                className={styles.portraitImage}
              />
            </div>
            <div className={styles.content}>
              <div data-sr="true" data-sr-delay="150">
                <h2 className={`display-h ${styles.heading}`}>
                  <span className="line-clip">
                    <span className="line-clip-inner">Thinking outside the box.</span>
                  </span>
                  <span className="line-clip">
                    <span className={`line-clip-inner ${styles.delayedLine}`}>
                      Aligning everything inside it.
                    </span>
                  </span>
                </h2>
              </div>
              <div data-sr="true" data-sr-delay="650">
                <p className="prose">
                  Hey, I&apos;m Anurag — a UX Designer with 3 years of experience designing enterprise products and AI-powered experiences. I&apos;ve worked on projects for global brands like Schaeffler and T-Mobile, turning complex requirements into intuitive digital experiences.
                  <br /><br />
                  {/* I&apos;m naturally curious, love solving problems, and have a habit of questioning everything. Fortunately, that&apos;s considered a skill in UX design. */}
                </p>
              </div>
              <div
                data-sr="true"
                data-sr-delay="750"
                className={styles.services}
              >
                <div className={styles.serviceColumn}>
                  <span>Enterprise Product Design</span>
                  <span>UX Architecture</span>
                  <span>Design Systems</span>
                </div>
                <div className={styles.serviceColumn}>
                  <span>AI-powered Experiences</span>
                  <span>Dashboards &amp; Data Products</span>
                  <span>Mobile Applications</span>
                </div>
              </div>
              <a
                href="/assets/anurag-malave-ux-designer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.resumeLink}
                aria-label="View my resume (opens in a new tab)"
              >
                View my resume <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
  );
}
