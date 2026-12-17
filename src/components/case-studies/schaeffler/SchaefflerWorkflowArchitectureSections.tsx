import type { ReactNode } from "react";
import { SectionLabel } from "./SchaefflerOverviewSections";
import EngineeringIcon, { type EngineeringIconKind } from "./SchaefflerEngineeringIcon";
import styles from "./SchaefflerWorkflowArchitectureSections.module.css";

type WorkflowStepData = { label: string; icon: EngineeringIconKind };

const traditionalSteps: WorkflowStepData[] = [
  { label: "Gather requirements", icon: "document" },
  { label: "Manually interpret specifications", icon: "search" },
  { label: "Gather domain knowledge", icon: "brain" },
  { label: "Refine technical requirements", icon: "edit" },
  { label: "Build Simulink models", icon: "hierarchy" },
  { label: "Review modelling guidelines", icon: "clipboard" },
];

const assistedSteps: WorkflowStepData[] = [
  { label: "Select & verify requirements", icon: "checklist" },
  { label: "Clarify with Chat Assistant", icon: "chat" },
  { label: "Enrich with HLR Analysis", icon: "brain" },
  { label: "Generate MATLAB / Simulink code", icon: "code" },
  { label: "Evaluate confidence scores", icon: "shield" },
  { label: "Review & refine", icon: "refresh" },
];

function WorkflowStep({ step, index, last }: { step: WorkflowStepData; index: number; last: boolean }) {
  return (
    <li className={styles.workflowStep} data-sr="true" data-sr-delay={String(60 + index * 45)}>
      <div className={styles.stepBody}>
        <span className={styles.stepIcon}><EngineeringIcon kind={step.icon} /></span>
        <span>{step.label}</span>
      </div>
      {!last && <svg className={styles.stepArrow} viewBox="0 0 16 20" fill="none" aria-hidden="true"><path d="M8 1v16m-5-5 5 5 5-5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
    </li>
  );
}

function WorkflowColumn({ assisted = false }: { assisted?: boolean }) {
  const steps = assisted ? assistedSteps : traditionalSteps;
  const id = assisted ? "assisted-workflow-heading" : "traditional-workflow-heading";

  return (
    <article className={styles.workflowColumn} data-assisted={assisted} aria-labelledby={id}>
      <header className={styles.workflowHeader} data-sr="true" data-sr-delay="60">
        <p className={styles.eyebrow}>{assisted ? "After — AI Assisted" : "Before — Traditional"}</p>
        <h3 id={id}>{assisted ? "Guided & connected." : "Manual & fragmented."}</h3>
      </header>
      <ol className={styles.workflowSteps}>
        {steps.map((step, index) => <WorkflowStep step={step} index={index} last={index === steps.length - 1} key={step.label} />)}
      </ol>
      <p className={styles.workflowTakeaway}>{assisted ? "Structured · Transparent · Human-controlled" : "Manual · Repetitive · Inconsistent"}</p>
    </article>
  );
}

function WorkflowComparison() {
  return (
    <>
      <div className={styles.workflowComparison}>
        <WorkflowColumn />
        <WorkflowColumn assisted />
      </div>
      <div className={styles.closingStatement} data-sr="true" data-sr-delay="80">
        <span><EngineeringIcon kind="sparkles" /></span>
        <p>Automate the work. Not the judgement.</p>
      </div>
    </>
  );
}

function ArchitectureNode({
  children,
  icon,
  detail,
  tone = "default",
  selected,
  delay = 0,
}: {
  children: ReactNode;
  icon?: EngineeringIconKind;
  detail?: string;
  tone?: "default" | "active" | "primary";
  selected?: boolean;
  delay?: number;
}) {
  return (
    <div className={styles.architectureNode} data-tone={tone} data-sr="true" data-sr-delay={String(delay)}>
      {selected !== undefined ? (
        <span className={styles.selectionMark} data-selected={selected} role="img" aria-label={selected ? "Selected" : "Not selected"}>
          {selected && <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8 3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
        </span>
      ) : icon && <span className={styles.nodeIcon}><EngineeringIcon kind={icon} /></span>}
      <span className={styles.nodeText}><strong>{children}</strong>{detail && <span>{detail}</span>}</span>
    </div>
  );
}

function HierarchyConnector() {
  return <svg className={styles.hierarchyConnector} viewBox="0 0 600 28" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M300 0v12M100 28V12h400v16M300 12v16" stroke="currentColor" vectorEffect="non-scaling-stroke" /></svg>;
}

function WorkflowConnector() {
  return <svg className={styles.workflowConnector} viewBox="0 0 20 22" fill="none" aria-hidden="true"><path d="M10 0v19m-4-4 4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function SelectedRequirementsFlow() {
  return (
    <div className={styles.requirementFlow} role="group" aria-label="Only Requirements 01 and 03 proceed to verification">
      <svg className={styles.selectionConnector} viewBox="0 0 600 42" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M100 0v20h200v19M500 0v20H300m-4 15 4 4 4-4" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className={styles.mobileSelection}>Selected: Requirement 01 + Requirement 03</p>
      <div className={styles.verificationNode}><ArchitectureNode icon="check" tone="active" delay={270}>Verify Selected Requirements</ArchitectureNode></div>
      <WorkflowConnector />
      <div className={styles.workspaceNode}><ArchitectureNode icon="sparkles" tone="primary" delay={310}>Enter Agentic AI Workspace</ArchitectureNode></div>
    </div>
  );
}

function RequirementBranch() {
  return (
    <div className={styles.expandedBranch}>
      <HierarchyConnector />
      <ul className={styles.treeLevel} aria-label="Requirements within Feature 02">
        {["01", "02", "03"].map((number) => (
          <li className={styles.treeItem} key={number}>
            <ArchitectureNode selected={number !== "02"} detail="Level 4 · L4" delay={220}>Requirement {number}</ArchitectureNode>
          </li>
        ))}
      </ul>
      <SelectedRequirementsFlow />
    </div>
  );
}

function FeatureBranch() {
  return (
    <div className={styles.expandedBranch}>
      <HierarchyConnector />
      <ul className={styles.treeLevel} aria-label="Features within Project 02">
        {["01", "02", "03"].map((number) => (
          <li className={styles.treeItem} key={number}>
            <ArchitectureNode icon="layers" detail="Level 3 · L3" tone={number === "02" ? "active" : "default"} delay={160}>Feature {number}</ArchitectureNode>
            {number === "02" && <RequirementBranch />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function InformationArchitecture() {
  return (
    <figure className={styles.architecture} aria-labelledby="architecture-caption">
      <figcaption className={styles.architectureIntro} id="architecture-caption" data-sr="true" data-sr-delay="60">
        <h3>Product Information Architecture</h3>
        <p>A hierarchical structure that helps engineers explore, select and verify the right requirements for AI processing.</p>
      </figcaption>
      <div className={styles.architectureTree}>
        <ul className={styles.treeRoot} aria-label="AI MBD platform information hierarchy">
          <li>
            <div className={styles.rootNode}><ArchitectureNode icon="layers" tone="primary">AI MBD Platform</ArchitectureNode></div>
            <div className={styles.rootConnector} aria-hidden="true" />
            <ul className={styles.treeRoot}>
              <li>
                <div className={styles.rootNode}><ArchitectureNode icon="folder" tone="active" delay={50}>All Projects</ArchitectureNode></div>
                <HierarchyConnector />
                <ul className={styles.treeLevel} aria-label="Projects">
                  {["01", "02", "03"].map((number) => (
                    <li className={styles.treeItem} key={number}>
                      <ArchitectureNode icon="folder" tone={number === "02" ? "active" : "default"} delay={100}>Project {number}</ArchitectureNode>
                      {number === "02" && <FeatureBranch />}
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>
      <ul className={styles.architectureLegend} aria-label="Diagram legend" data-sr="true" data-sr-delay="80">
        <li><span data-key="primary" />Primary flow</li>
        <li><span data-key="active" />Active branch</li>
        <li><span data-key="hierarchy" />Information hierarchy</li>
      </ul>
    </figure>
  );
}

export function SchaefflerWorkflowTransformationSection() {
  return (
    <section id="workflow-transformation" tabIndex={-1} className={[styles.section, styles.workflowSection].join(" ")} aria-labelledby="workflow-transformation-heading">
      <div className={styles.container}>
        <SectionLabel number="07" title="Rethinking the Workflow" />
        <h2 id="workflow-transformation-heading" className={styles.sectionHeadline} data-sr="true" data-sr-delay="80"><span className={styles.mutedLine}>Rethinking the workflow.</span><span>Not reinventing engineering.</span></h2>
        <p className={styles.sectionIntro} data-sr="true" data-sr-delay="140">A guided AI-assisted workflow designed to reduce repetitive engineering effort while keeping engineers in control.</p>
        <WorkflowComparison />
      </div>
    </section>
  );
}

export function SchaefflerInformationArchitectureSection() {
  return (
    <section id="information-architecture" tabIndex={-1} className={[styles.section, styles.architectureSection].join(" ")} aria-labelledby="information-architecture-heading">
      <div className={styles.container}>
        <SectionLabel number="08" title="Information Architecture" />
        <h2 id="information-architecture-heading" className={styles.sectionHeadline} data-sr="true" data-sr-delay="80"><span className={styles.mutedLine}>Complex information.</span><span>A simple structure.</span></h2>
        <InformationArchitecture />
      </div>
    </section>
  );
}
