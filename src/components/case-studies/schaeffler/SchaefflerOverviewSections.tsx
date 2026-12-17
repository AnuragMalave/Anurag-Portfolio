import styles from "./SchaefflerOverviewSections.module.css";
import ProjectContextLink from "./ProjectContextLink";

const projectDetails = [
  { label: "My Role", value: "UX Designer" },
  { label: "Platform", value: "Enterprise Web App" },
  { label: "Technology", value: "Agentic AI, LLM & RAG" },
];

type IconKind = "document" | "penTool" | "check" | "chat" | "analysis" | "code";

function OutlineIcon({ kind }: { kind: IconKind }) {
  const shapes = {
    document: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    penTool: (
      <>
        <path d="m12 3 9 9-9 9-9-9 9-9Z" />
        <path d="M12 3v11" />
        <circle cx="12" cy="16" r="2" />
      </>
    ),
    check: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.5 2.5L16 9" />
      </>
    ),
    chat: (
      <>
        <path d="M5 5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 3V7a2 2 0 0 1 1-2Z" />
        <path d="M8 10h8M8 14h5" />
      </>
    ),
    analysis: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="m7 15 3-3 2 2 5-5M15 9h2v2" />
      </>
    ),
    code: (
      <>
        <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 5l-4 14" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes[kind]}
    </svg>
  );
}

export function SectionLabel({
  number,
  title,
  readTime = false,
}: {
  number: string;
  title: string;
  readTime?: boolean;
}) {
  return (
    <div className={styles.sectionLabel} data-sr="true" data-sr-delay="0">
      <span className={styles.sectionLabelText}>
        <span>{number}</span>
        <span aria-hidden="true">/</span>
        <span>{title}</span>
      </span>
      <span className={styles.sectionLabelRule} aria-hidden="true" />
      {readTime && (
        <span className={styles.readTime}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          1 MIN READ
        </span>
      )}
    </div>
  );
}

const summaryItems: { number: string; title: string; copy: string; icon: IconKind }[] = [
  {
    number: "01",
    title: "The Problem",
    copy: "Automotive engineers relied on manual, time-consuming processes to translate complex requirements into Simulink models. Fragmented information, inconsistent interpretations and uncertainty around AI-generated outputs made the engineering workflow inefficient and difficult to trust.",
    icon: "document",
  },
  {
    number: "02",
    title: "What I Did",
    copy: "I designed a guided, human-centred Agentic AI experience that breaks complex engineering workflows into manageable stages. My approach focused on simplifying requirement discovery, making AI interactions transparent, and introducing meaningful checkpoints that keep engineers in control throughout the process.",
    icon: "penTool",
  },
  {
    number: "03",
    title: "The Result",
    copy: "A unified, end-to-end design connecting requirement selection, three specialised AI agents, code generation and confidence evaluation. The experience was designed to reduce repetitive effort, minimise ambiguity and help engineers make more informed decisions about AI-generated outputs.",
    icon: "check",
  },
];

const workflowStages: { title: string; detail: string; icon: IconKind }[] = [
  { title: "Requirements", detail: "Select & verify", icon: "document" },
  { title: "Clarification", detail: "Chat Assistant", icon: "chat" },
  { title: "Enrichment", detail: "HLR Analysis", icon: "analysis" },
  { title: "Generation", detail: "MATLAB / Simulink", icon: "code" },
];

function WorkflowIllustration() {
  return (
    <div className={styles.workflow} data-sr="true" data-sr-delay="120">
      <p className={styles.workflowLabel}>From engineering intent to code</p>
      <ol className={styles.workflowStages}>
        {workflowStages.map((stage, index) => (
          <li className={styles.workflowStage} key={stage.title}>
            <span className={styles.workflowIcon}><OutlineIcon kind={stage.icon} /></span>
            <span className={styles.workflowStageText}>
              <strong>{stage.title}</strong>
              <span>{stage.detail}</span>
            </span>
            {index < workflowStages.length - 1 && (
              <svg className={styles.workflowArrow} viewBox="0 0 36 12" fill="none" aria-hidden="true">
                <path d="M1 6h32m-6-4 6 4-6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </li>
        ))}
      </ol>
      <div className={styles.humanControl}>
        <span aria-hidden="true" />
        <p>Human control throughout</p>
        <span aria-hidden="true" />
      </div>
    </div>
  );
}

export function SchaefflerProjectGlanceSection() {
  return (
    <section className={styles.glanceSection} aria-label="Project details">
      <div className={styles.container}>
        <dl className={styles.metadataGrid} data-sr="true" data-sr-delay="100">
          {projectDetails.map((detail) => (
            <div className={styles.metadataItem} key={detail.label}>
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function SchaefflerOneMinuteSection() {
  return (
    <section id="one-minute-version" tabIndex={-1} className={styles.oneMinuteSection} aria-labelledby="one-minute-heading">
      <div className={styles.container}>
        <SectionLabel number="02" title="The Quick Overview" readTime />
        <h2 id="one-minute-heading" className={styles.headline} data-sr="true" data-sr-delay="100">
          <span className={styles.headlineMuted}>Short on time?</span>
          <span className={styles.headlineStrong}>Here&apos;s the 1-minute version.</span>
        </h2>

        <div className={styles.summaryGrid}>
          {summaryItems.map((item, index) => (
            <article className={styles.summaryItem} key={item.number} data-sr="true" data-sr-delay={String(180 + index * 110)}>
              <span className={styles.summaryIcon}><OutlineIcon kind={item.icon} /></span>
              <span className={styles.summaryNumber}>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>

        <WorkflowIllustration />

        <ProjectContextLink className={styles.transition}>
          <span>Let&apos;s dive a little deeper.</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 4v15m-6-6 6 6 6-6" />
          </svg>
        </ProjectContextLink>
      </div>
    </section>
  );
}
