import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { SectionLabel } from "./SchaefflerOverviewSections";
import ConceptIllustration from "./SchaefflerConceptIllustrations";
import styles from "./SchaefflerContextProblemSections.module.css";

const diagramAssets = {
  context: {
    src: "/projects/schaeffler/diagrams/mbd-context.webp",
    alt: "Conceptual vehicle wireframe linked to engineering simulation nodes",
  },
  process: {
    src: "/projects/schaeffler/diagrams/pain-point-process.webp",
    alt: "Conceptual requirement documents, spreadsheet elements and repeated engineering tasks",
  },
  knowledge: {
    src: "/projects/schaeffler/diagrams/pain-point-knowledge.webp",
    alt: "Conceptual fragmented engineering information and disconnected knowledge nodes",
  },
  compliance: {
    src: "/projects/schaeffler/diagrams/pain-point-compliance.webp",
    alt: "Conceptual engineering specification, verification checklist and code",
  },
} as const;

type DiagramKind = keyof typeof diagramAssets;

const visualStyles: Record<DiagramKind, string> = {
  context: styles.contextVisual,
  process: styles.processVisual,
  knowledge: styles.knowledgeVisual,
  compliance: styles.complianceVisual,
};

function ConceptVisual({ kind }: { kind: DiagramKind }) {
  const asset = diagramAssets[kind];
  const assetIsAvailable = existsSync(join(process.cwd(), "public", asset.src.slice(1)));

  return (
    <div className={[styles.visualFrame, visualStyles[kind]].join(" ")}>
      {assetIsAvailable ? (
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes="(max-width: 760px) 100vw, 50vw"
          className={styles.visualImage}
        />
      ) : (
        <div className={styles.svgIllustration} role="img" aria-label={asset.alt}>
          <ConceptIllustration kind={kind} />
        </div>
      )}
    </div>
  );
}

type SmallIconKind = "requirements" | "simulation" | "implementation" | "zap" | "eye" | "shield";

function SmallIcon({ kind }: { kind: SmallIconKind }) {
  const shapes = {
    requirements: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    simulation: (
      <>
        <rect x="3" y="4" width="18" height="15" rx="2" />
        <path d="M8 22h8M12 19v3M6 14l3-4 3 2 4-5 2 3" />
      </>
    ),
    implementation: (
      <>
        <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 5l-4 14" />
      </>
    ),
    zap: (
      <>
        <path d="m13 2-9 11h7l-1 9 10-12h-7l0-8Z" />
      </>
    ),
    eye: (
      <>
        <path d="M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6-10-6-10-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    shield: (
      <>
        <path d="M12 2 4 5v6c0 5.4 3.5 8.8 8 11 4.5-2.2 8-5.6 8-11V5l-8-3Z" />
        <path d="m8.5 12 2.4 2.4 4.8-5" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes[kind]}
    </svg>
  );
}

const processSteps: { title: string; detail: string; icon: SmallIconKind }[] = [
  { title: "Requirements", detail: "Define system behaviour.", icon: "requirements" },
  { title: "Simulation", detail: "Model and test behaviour.", icon: "simulation" },
  { title: "Implementation", detail: "Generate software code.", icon: "implementation" },
];

function MbdProcess() {
  return (
    <div className={styles.mbdProcess} data-sr="true" data-sr-delay="150" aria-label="Model-Based Development process">
      <ol className={styles.processSteps}>
        {processSteps.map((step, index) => (
          <li className={styles.processStep} key={step.title}>
            <span className={styles.processIcon}><SmallIcon kind={step.icon} /></span>
            <span className={styles.processText}>
              <strong>{step.title}</strong>
              <span>{step.detail}</span>
            </span>
            {index < processSteps.length - 1 && (
              <svg className={styles.processArrow} viewBox="0 0 40 12" fill="none" aria-hidden="true">
                <path d="M1 6h36m-6-4 6 4-6 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

const painPoints: {
  number: string;
  label: string;
  headline: string;
  description: string;
  visual: DiagramKind;
}[] = [
  {
    number: "01",
    label: "Process Inefficiency",
    headline: "Requirements had to be interpreted by hand.",
    description: "Without standardised inputs, engineers repeated the same steps across teams to build Simulink models.",
    visual: "process",
  },
  {
    number: "02",
    label: "Knowledge Gaps",
    headline: "Knowledge was scattered across people.",
    description: "Formulas, domain logic and edge cases sat with individual engineers, making incomplete requirements harder to resolve.",
    visual: "knowledge",
  },
  {
    number: "03",
    label: "Compliance Barriers",
    headline: "Compliance added another manual step.",
    description: "Models had to follow strict internal guidelines, but engineers lacked dedicated tooling to check them efficiently.",
    visual: "compliance",
  },
];

function PainPoint({
  point,
  index,
}: {
  point: (typeof painPoints)[number];
  index: number;
}) {
  return (
    <article
      className={styles.painPoint}
      data-sr="true"
      data-sr-delay={String(index * 90)}
    >
      <div className={styles.painContent}>
        <p className={styles.painLabel}>Pain Point {point.number} / {point.label}</p>
        <h3>{point.headline}</h3>
        <p className={styles.painDescription}>{point.description}</p>
      </div>
      <div className={styles.painVisual}><ConceptVisual kind={point.visual} /></div>
    </article>
  );
}

const designObjectives: { title: string; detail: string; icon: SmallIconKind }[] = [
  { title: "Simplify", detail: "Reduce repetitive manual effort.", icon: "zap" },
  { title: "Make Transparent", detail: "Make AI processes understandable.", icon: "eye" },
  { title: "Empower", detail: "Keep engineers in control.", icon: "shield" },
];

export function SchaefflerContextSection() {
  return (
    <section id="project-context" tabIndex={-1} className={[styles.section, styles.contextSection].join(" ")} aria-labelledby="project-context-heading">
      <div className={styles.container}>
        <SectionLabel number="03" title="The Context" />
        <h2 id="project-context-heading" className={styles.sectionHeadline} data-sr="true" data-sr-delay="90">
          <span className={styles.mutedLine}>Engineering is already complex.</span>
          <span>The workflow doesn&apos;t have to be.</span>
        </h2>

        <div className={styles.contextIntro} data-sr="true" data-sr-delay="160">
          <div className={styles.contextCopy}>
            <h3>What exactly is Model-Based Development?</h3>
            <p>Modern vehicles rely on complex software systems to manage everything from wheel torque to hydraulic mechanisms.</p>
            <p>Model-Based Development (MBD) enables engineers to design, simulate and validate these systems using virtual models before implementing them in physical vehicles. Tools like MATLAB and Simulink play a central role in this process.</p>
            <p>But before a model can be built, engineers must translate written requirements into precise technical specifications. And that&apos;s where the complexity begins.</p>
          </div>
          <ConceptVisual kind="context" />
        </div>

        <MbdProcess />
      </div>
    </section>
  );
}

export function SchaefflerProblemSection() {
  return (
    <section id="problem-statement" tabIndex={-1} className={[styles.section, styles.problemSection].join(" ")} aria-labelledby="problem-statement-heading">
      <div className={styles.container}>
        <SectionLabel number="04" title="The Problem" />
        <h2 id="problem-statement-heading" className={styles.sectionHeadline} data-sr="true" data-sr-delay="90">
          <span className={styles.mutedLine}>From requirements to models,</span>
          <span>the path was still manual.</span>
        </h2>
        <p className={styles.problemLead} data-sr="true" data-sr-delay="170">
          Turning written requirements into Simulink models meant repeated interpretation, scattered knowledge and manual checks against modelling guidelines.
        </p>

        <div className={styles.painPoints}>
          {painPoints.map((point, index) => <PainPoint point={point} index={index} key={point.number} />)}
        </div>

        <div className={styles.uxPerspective} data-sr="true" data-sr-delay="100">
          <p className={styles.uxLabel}>The UX Perspective</p>
          <p>The UX challenge was to reduce manual effort while making AI outputs <strong>visible</strong> and <strong>reviewable</strong>, so engineers could stay <strong>in control</strong>.</p>
        </div>
      </div>
    </section>
  );
}

export function SchaefflerDesignChallengeSection() {
  return (
    <section id="design-challenge" tabIndex={-1} className={[styles.section, styles.challengeSection].join(" ")} aria-labelledby="design-challenge-heading">
      <div className={styles.container}>
        <div className={styles.challengeBlock} data-sr="true" data-sr-delay="80">
          <p className={styles.challengeLabel}>The Design Challenge</p>
          <h2 id="design-challenge-heading">How might we simplify complex engineering workflows with AI, without compromising human control, traceability or trust?</h2>
          <div className={styles.objectives}>
            {designObjectives.map((objective) => (
              <div className={styles.objective} key={objective.title}>
                <span className={styles.objectiveIcon}><SmallIcon kind={objective.icon} /></span>
                <h3>{objective.title}</h3>
                <p>{objective.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
