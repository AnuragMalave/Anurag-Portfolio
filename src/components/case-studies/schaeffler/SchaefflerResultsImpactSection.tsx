import { schaefflerResultMetrics, type SchaefflerResultMetric } from "@/lib/schaeffler-results";
import { SectionLabel } from "./SchaefflerOverviewSections";
import EngineeringIcon from "./SchaefflerEngineeringIcon";
import styles from "./SchaefflerResultsImpactSection.module.css";

function ResultIcon({ kind }: { kind: SchaefflerResultMetric["icon"] | "messages" }) {
  if (kind === "layers") return <EngineeringIcon kind="layers" />;

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "timer" && <><circle cx="12" cy="14" r="8" /><path d="M12 6V2M9 2h6m4 6 2-2M12 10v5" /></>}
      {kind === "workflow" && <><circle cx="5" cy="18" r="3" /><circle cx="19" cy="6" r="3" /><path d="M5 15v-3a6 6 0 0 1 6-6h5" /></>}
      {kind === "messages" && <><path d="M4 3h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M8 7h7M8 11h5m6-3h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-5l-2-2" /></>}
    </svg>
  );
}

const statusLabels: Record<SchaefflerResultMetric["status"], string> = {
  illustrative: "Illustrative figure · Unverified",
  "design-scope": "Design scope",
  validated: "Validated result",
};

function ResultMetric({ metric, index }: { metric: SchaefflerResultMetric; index: number }) {
  return (
    <li className={styles.metric} data-status={metric.status} data-sr="true" data-sr-delay={String(80 + index * 80)}>
      <div className={styles.metricTop}>
        <span className={styles.metricIcon}><ResultIcon kind={metric.icon} /></span>
        <p className={styles.metricValue}>{metric.value}{metric.unit && <> <span className={styles.metricUnit}>{metric.unit}</span></>}</p>
      </div>
      <p className={styles.metricStatus}>{statusLabels[metric.status]}</p>
      <h3>{metric.title}</h3>
      <p className={styles.metricDescription}>{metric.description}</p>
    </li>
  );
}

function NumericalHighlights() {
  const illustrativeValues = schaefflerResultMetrics
    .filter((metric) => metric.status === "illustrative")
    .map((metric) => `${metric.value}${metric.unit ? ` ${metric.unit}` : ""}`);
  const valuesLabel = new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(illustrativeValues);

  return (
    <div className={styles.metricsPanel}>
      <ul className={styles.metricsGrid} aria-label="Design targets and workflow scope" aria-describedby={illustrativeValues.length ? "results-metrics-note" : undefined}>
        {schaefflerResultMetrics.map((metric, index) => <ResultMetric metric={metric} index={index} key={metric.id} />)}
      </ul>
      {illustrativeValues.length > 0 && <p id="results-metrics-note" className={styles.metricsNote}>{valuesLabel} {illustrativeValues.length === 1 ? "is an illustrative design figure, not a validated project result." : "are illustrative design figures, not validated project results."}</p>}
    </div>
  );
}

function EngineerImpact() {
  return (
    <aside className={styles.engineerImpact} aria-labelledby="engineer-impact-heading" data-sr="true" data-sr-delay="80">
      <div className={styles.impactRail} aria-hidden="true"><span className={styles.impactIcon}><ResultIcon kind="messages" /></span><span className={styles.impactAccent} /></div>
      <div className={styles.impactCopy}>
        <h3 id="engineer-impact-heading">What this means for engineers</h3>
        <p className={styles.impactLead}>Instead of repeatedly interpreting requirements and reconstructing technical logic, engineers have a guided environment to clarify their intent, review AI-generated outputs and make informed decisions at every critical stage.</p>
        <p className={styles.impactSupporting}>The experience is designed to reduce repetitive work while providing greater clarity and control throughout the engineering process.</p>
      </div>
    </aside>
  );
}

export default function SchaefflerResultsImpactSection() {
  return (
    <section id="results-impact" tabIndex={-1} className={styles.section} aria-labelledby="results-impact-heading">
      <div className={styles.container}>
        <SectionLabel number="12" title="Results & Impact" />
        <h2 id="results-impact-heading" className={styles.sectionHeadline} data-sr="true" data-sr-delay="80"><span className={styles.mutedLine}>Less time interpreting.</span><span>More time engineering.</span></h2>
        <p className={styles.sectionIntro} data-sr="true" data-sr-delay="140">The AI MBD experience brings requirement interpretation, technical analysis and code generation into a single guided workflow — designed to reduce manual effort while keeping engineering decisions in human hands.</p>
        <NumericalHighlights />
        <EngineerImpact />
      </div>
    </section>
  );
}
