import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { SectionLabel } from "./SchaefflerOverviewSections";
import {
  InsightIllustration,
  PersonaAvatar,
  type InsightIllustrationKind,
} from "./SchaefflerUserInsightsIllustrations";
import styles from "./SchaefflerUserInsightsSections.module.css";

// Add the final WebPs at these paths to replace the conceptual SVG fallbacks.
// Availability is resolved on the server, following the existing diagram pattern.
const assets = {
  persona: {
    src: "/projects/schaeffler/diagrams/persona-omkar.webp",
    alt: "Illustrative portrait of Omkar, an Indian automotive software engineer",
  },
  context: {
    src: "/projects/schaeffler/diagrams/insight-context.webp",
    alt: "Layered engineering folders and requirement documents organised into a hierarchy",
  },
  clarification: {
    src: "/projects/schaeffler/diagrams/insight-clarification.webp",
    alt: "Conversation bubbles and a question mark representing requirement clarification",
  },
  transparency: {
    src: "/projects/schaeffler/diagrams/insight-transparency.webp",
    alt: "An AI component connected to visible specialised agent nodes",
  },
  trust: {
    src: "/projects/schaeffler/diagrams/insight-trust.webp",
    alt: "A confidence gauge alongside a verification checklist",
  },
  "human-agency": {
    src: "/projects/schaeffler/diagrams/insight-human-agency.webp",
    alt: "Circular iteration arrows surrounding a confirmation checkmark",
  },
} as const;

function assetIsAvailable(src: string) {
  return existsSync(join(process.cwd(), "public", src.slice(1)));
}

type PersonaIconKind = "target" | "triangleAlert" | "layers" | "shieldCheck";

function PersonaIcon({ kind }: { kind: PersonaIconKind }) {
  const shapes = {
    target: (
      <>
        <circle cx="11" cy="13" r="9" />
        <circle cx="11" cy="13" r="5" />
        <path d="m11 13 9-9m-4 0h4v4" />
      </>
    ),
    triangleAlert: (
      <>
        <path d="m10.3 3.6-8 14A2 2 0 0 0 4 20.5h16a2 2 0 0 0 1.7-2.9l-8-14a2 2 0 0 0-3.4 0Z" />
        <path d="M12 8v5m0 3.5h.01" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5" />
      </>
    ),
    shieldCheck: (
      <>
        <path d="m12 2 8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3Z" />
        <path d="m8.5 12 2.4 2.4 4.8-5" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes[kind]}
    </svg>
  );
}

const personaCategories: {
  title: string;
  icon: PersonaIconKind;
  items: string[];
}[] = [
  {
    title: "Goals",
    icon: "target",
    items: [
      "Convert requirements into working Simulink models.",
      "Maintain accuracy and traceability.",
      "Evaluate generated code confidently.",
    ],
  },
  {
    title: "Frustrations",
    icon: "triangleAlert",
    items: [
      "Repetitive manual modelling.",
      "Requirements scattered across documents.",
      "Uncertainty around AI-generated code.",
    ],
  },
  {
    title: "Needs",
    icon: "layers",
    items: [
      "A guided engineering workflow.",
      "Transparent AI interactions.",
      "Control over inputs and outputs.",
    ],
  },
  {
    title: "Responsibilities",
    icon: "shieldCheck",
    items: [
      "Embedded software development.",
      "System modelling and validation.",
      "Maintaining ASIL-related safety requirements.",
    ],
  },
];

function UserPersona() {
  const portrait = assets.persona;

  return (
    <figure className={styles.personaFigure} aria-labelledby="omkar-name" aria-describedby="omkar-caption">
      <div className={styles.persona}>
        <div className={styles.portrait} data-sr="true" data-sr-delay="0">
          {assetIsAvailable(portrait.src) ? (
            <Image src={portrait.src} alt={portrait.alt} fill sizes="(max-width: 650px) 240px, (max-width: 1150px) 30vw, 20vw" className={styles.portraitImage} />
          ) : (
            <div className={styles.avatar} role="img" aria-label="Neutral illustrative avatar representing Omkar">
              <PersonaAvatar />
            </div>
          )}
        </div>

        <div className={styles.personaBio} data-sr="true" data-sr-delay="80">
          <p className={styles.eyebrow}>Primary User Persona</p>
          <h3 id="omkar-name">Meet Omkar.</h3>
          <p className={styles.designation}>Model-Based Design Engineer</p>
          <p className={styles.domain}>Automotive · Embedded Software Systems</p>
          <p className={styles.personaDescription}>Works on complex vehicle systems, translating written requirements into functional engineering models while maintaining accuracy, traceability and safety standards.</p>
        </div>

        <div className={styles.personaCategories}>
          {personaCategories.map((category, index) => (
            <div className={styles.personaCategory} key={category.title} data-sr="true" data-sr-delay={String(120 + index * 60)}>
              <div className={styles.categoryHeading}>
                <span className={styles.categoryIcon}><PersonaIcon kind={category.icon} /></span>
                <h4>{category.title}</h4>
              </div>
              <ul>
                {category.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <figcaption id="omkar-caption" className={styles.personaCaption}>Omkar is an illustrative, role-based persona.</figcaption>
    </figure>
  );
}

type Insight = {
  number: string;
  kind: InsightIllustrationKind;
  headline: string;
  description: string;
  opportunity: string;
};

const insights: Insight[] = [
  {
    number: "01",
    kind: "context",
    headline: "Engineers need context before taking action.",
    description: "Requirements belong to larger projects, features and safety classifications. Presenting them without context makes decision-making more difficult.",
    opportunity: "Create a structured information hierarchy.",
  },
  {
    number: "02",
    kind: "clarification",
    headline: "Incomplete inputs need clarification, not assumptions.",
    description: "High-level requirements may lack the mathematical detail, constraints or technical logic necessary for modelling.",
    opportunity: "Introduce conversational clarification before generation.",
  },
  {
    number: "03",
    kind: "transparency",
    headline: "AI shouldn't feel like a black box.",
    description: "Engineers need to understand how their requirements are being processed and what happens at each stage.",
    opportunity: "Make specialised agents, progress and hand-offs visible.",
  },
  {
    number: "04",
    kind: "trust",
    headline: "Trust requires more than a percentage.",
    description: "A confidence score alone cannot establish whether generated code is reliable or appropriate for engineering use.",
    opportunity: "Provide metric explanations and actionable improvement suggestions.",
  },
  {
    number: "05",
    kind: "human-agency",
    headline: "Automation shouldn't remove human agency.",
    description: "Engineers need the ability to review, modify and refine inputs before accepting generated outputs.",
    opportunity: "Introduce confirmation checkpoints and iterative refinement.",
  },
];

function InsightRow({ insight }: { insight: Insight }) {
  const asset = assets[insight.kind];

  return (
    <article className={styles.insightRow} aria-labelledby={`insight-${insight.number}-heading`} data-sr="true" data-sr-delay="60">
      <div className={styles.insightVisual} data-tone={insight.kind}>
        {assetIsAvailable(asset.src) ? (
          <Image src={asset.src} alt={asset.alt} fill sizes="(max-width: 700px) 100vw, 20vw" className={styles.insightImage} />
        ) : (
          <div className={styles.svgIllustration} role="img" aria-label={asset.alt}>
            <InsightIllustration kind={insight.kind} />
          </div>
        )}
      </div>
      <div className={styles.insightContent}>
        <p className={styles.eyebrow}>Insight {insight.number}</p>
        <h3 id={`insight-${insight.number}-heading`}>{insight.headline}</h3>
        <p className={styles.insightDescription}>{insight.description}</p>
      </div>
      <div className={styles.opportunity}>
        <p className={styles.opportunityLabel}>Design Opportunity</p>
        <p className={styles.opportunityStatement}>{insight.opportunity}</p>
      </div>
    </article>
  );
}

export function SchaefflerUnderstandingUserSection() {
  return (
    <section id="understanding-the-user" tabIndex={-1} className={[styles.section, styles.userSection].join(" ")} aria-labelledby="understanding-the-user-heading">
      <div className={styles.container}>
        <SectionLabel number="05" title="Understanding the User" />
        <h2 id="understanding-the-user-heading" className={styles.sectionHeadline} data-sr="true" data-sr-delay="90">
          <span className={styles.mutedLine}>Before designing for AI,</span>
          <span>I had to understand the humans.</span>
        </h2>
        <div className={styles.sectionIntro} data-sr="true" data-sr-delay="160">
          <p>Designing for automotive engineers meant understanding more than their interaction with software. It required understanding how they interpret requirements, apply domain knowledge, navigate safety constraints and evaluate technical outputs.</p>
          <p>The goal was to introduce AI into their existing engineering workflow without taking away the control and precision their work demands.</p>
        </div>
        <UserPersona />
      </div>
    </section>
  );
}

export function SchaefflerKeyInsightsSection() {
  return (
    <section id="key-insights" tabIndex={-1} className={[styles.section, styles.insightsSection].join(" ")} aria-labelledby="key-insights-heading">
      <div className={styles.container}>
        <SectionLabel number="06" title="Key Insights" />
        <h2 id="key-insights-heading" className={styles.sectionHeadline} data-sr="true" data-sr-delay="90">
          <span className={styles.mutedLine}>Understanding the workflow.</span>
          <span>Not just the requirements.</span>
        </h2>
        <p className={styles.sectionIntro} data-sr="true" data-sr-delay="160">Key insights from the engineering context and user needs, with the corresponding design opportunities.</p>
        <div className={styles.insights}>
          {insights.map((insight) => <InsightRow insight={insight} key={insight.number} />)}
        </div>
      </div>
    </section>
  );
}
