import Image from "next/image";
import { schaefflerScreens, type SchaefflerScreenAsset } from "@/lib/schaeffler-assets";
import OneMinuteLink from "./OneMinuteLink";
import PrototypeSectionLink from "./PrototypeSectionLink";
import styles from "./SchaefflerHeroSection.module.css";

const categoryTags = [
  "Enterprise UX",
  "Agentic AI",
  "Human-AI Interaction",
  "Automotive Engineering",
];

const highlights = [
  { value: "3", label: "Specialised AI agents", detail: "One guided workflow." },
  { value: "4", label: "Workflow phases", detail: "From selection to generation." },
  { value: "14", label: "UI screens and states", detail: "A complete end-to-end design experience." },
];

const mockupScreens = {
  dashboard: schaefflerScreens[1],
  analysis: schaefflerScreens[8],
  code: schaefflerScreens[10],
};

function ProductScreen({
  screen,
  className,
  priority = false,
}: {
  screen: SchaefflerScreenAsset;
  className: string;
  priority?: boolean;
}) {
  return (
    <div className={`${styles.productScreen} ${className}`}>
      <Image
        src={screen.imagePath}
        alt={screen.alt}
        fill
        sizes="(max-width: 640px) 88vw, (max-width: 1100px) 72vw, 42vw"
        priority={priority}
        className={styles.screenImage}
      />
    </div>
  );
}

function ProductMockup() {
  return (
    <div className={styles.mockupStage} role="group" aria-label="Schaeffler AI MBD product interfaces">
      <ProductScreen screen={mockupScreens.dashboard} className={styles.dashboardScreen} priority />
      <ProductScreen screen={mockupScreens.code} className={styles.codeScreen} />
      <ProductScreen screen={mockupScreens.analysis} className={styles.analysisScreen} priority />
      <div className={styles.confidenceScreen} aria-label="Model Confidence Score: Robustness 50%, Fairness 96%">
        <div className={styles.confidenceTitle}>Model Confidence Score</div>
        <div className={styles.confidenceMetric}>
          <div className={styles.confidenceMetricHeading}><span>Robustness</span><strong>50%</strong></div>
          <div className={styles.confidenceTrack}><span className={styles.robustnessFill} /></div>
        </div>
        <div className={styles.confidenceMetric}>
          <div className={styles.confidenceMetricHeading}><span>Fairness</span><strong>96%</strong></div>
          <div className={styles.confidenceTrack}><span className={styles.fairnessFill} /></div>
        </div>
      </div>
    </div>
  );
}

export default function SchaefflerHeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="schaeffler-heading">
      <div className={styles.container}>
        <div className={styles.eyebrowRow}>
          <div className={styles.caseLabel}>
            <span>Case Study</span>
            <span aria-hidden="true">/</span>
            <span>01</span>
            <span className={styles.eyebrowRule} aria-hidden="true" />
          </div>
          <span className={styles.category}>Enterprise × Agentic AI</span>
        </div>

        <div className={styles.columns}>
          <div className={styles.content}>
            <div className={styles.projectName} data-sr="true" data-sr-delay="0">
              <Image className={styles.brandName} src="/assets/schaeffler-logo.svg" alt="Schaeffler" width={285} height={32} unoptimized />
              <span className={styles.brandDivider} aria-hidden="true" />
              <span className={styles.productName}>AI MBD</span>
            </div>

            <h1 id="schaeffler-heading" className={styles.headline} data-sr="true" data-sr-delay="80">
              <span className={styles.headlineMuted}>From requirements to code.</span>
              <span className={styles.headlineStrong}>With humans in control.</span>
            </h1>

            <p className={styles.description} data-sr="true" data-sr-delay="170">
              A human-centred approach to Agentic AI, designed to simplify complex engineering workflows,
              reduce requirement ambiguity and help automotive engineers evaluate AI-generated code.
            </p>

            <ul className={styles.tags} aria-label="Project categories" data-sr="true" data-sr-delay="260">
              {categoryTags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>

            <div className={styles.highlights} aria-label="Project scope">
              {highlights.map((item, index) => (
                <div
                  key={item.label}
                  className={styles.highlight}
                  data-sr="true"
                  data-sr-delay={String(340 + index * 90)}
                >
                  <strong className={styles.highlightNumber}>{item.value}</strong>
                  <span className={styles.highlightLabel}>{item.label}</span>
                  <span className={styles.highlightDetail}>{item.detail}</span>
                </div>
              ))}
            </div>

            <div className={styles.actions} data-sr="true" data-sr-delay="650">
              <PrototypeSectionLink className={styles.primaryAction}>
                View Prototype <span aria-hidden="true">↗</span>
              </PrototypeSectionLink>
              <OneMinuteLink className={styles.secondaryAction}>
                Read the 1-Minute Version <span aria-hidden="true">↓</span>
              </OneMinuteLink>
            </div>
          </div>

          <ProductMockup />
        </div>
      </div>
    </section>
  );
}
