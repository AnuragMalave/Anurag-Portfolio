import Link from "next/link";
import { projects } from "@/lib/projects";
import SectionLabel from "./SectionLabel";
import styles from "./SelectedWorkSection.module.css";

function ProjectRow({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const inner = (
    <>
      <div className={styles.content}>
        <h3
          className={styles.title}
        >
          <span className={styles.titleInner}>{p.title}</span>
        </h3>
        <p className="prose">{p.short}</p>
        <div className={styles.tagsLeft}>
          {p.tags.map((t) => (
            <span className={styles.tagChip} key={t}>
              {t}
            </span>
          ))}
        </div>
        {p.comingSoon && (
          <span
            className={`${styles.tagChip} ${styles.comingSoon}`}
          >
            Case study coming soon
          </span>
        )}
      </div>
      <div
        data-curtain="true"
        className={`portfolio-listing-image ${styles.imageFrame}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.image}
          alt={p.imageAlt ?? p.title}
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
          className={styles.image}
        />
        <div className={styles.tagsOverlay}>
          {p.tags.map((t) => (
            <span className={styles.tagPill} key={t}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  if (p.comingSoon) {
    return (
      <div
        data-sr="true"
        data-sr-delay={String(i * 80)}
        className={`section-grid ${styles.row} ${styles.hoverable}`}
      >
        {inner}
      </div>
    );
  }
  return (
    <Link
      href={`/work/${p.slug}`}
      data-sr="true"
      data-sr-delay={String(i * 80)}
      className={`section-grid portfolio-row--link ${styles.row} ${styles.link}`}
    >
      {inner}
    </Link>
  );
}

export default function SelectedWorkSection() {
  return (
      <section id="portfolio" className={styles.section}>
        <div className={`section-inner ${styles.inner}`}>
          <SectionLabel n="02" text="Selected works" />
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} p={p} i={i} />
          ))}
        </div>
      </section>
  );
}
