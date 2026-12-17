import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { schaefflerScreens, type SchaefflerScreenAsset } from "@/lib/schaeffler-assets";
import { SectionLabel } from "./SchaefflerOverviewSections";
import EngineeringIcon from "./SchaefflerEngineeringIcon";
import styles from "./SchaefflerDesignSolutionSection.module.css";

type ScreenId = (typeof schaefflerScreens)[number]["id"];
type Screenshot = { asset: SchaefflerScreenAsset; width: number; height: number };
type Crop = readonly [x: number, y: number, width: number, height: number];
type FeatureKind = "discovery" | "context" | "verification" | "transparency" | "confidence" | "studio";

function screenshot(id: ScreenId, width: number, height: number): Screenshot {
  const asset = schaefflerScreens.find((item) => item.id === id);
  if (!asset) throw new Error(`Missing Schaeffler screenshot configuration: ${id}`);
  return { asset, width, height };
}

const screens = {
  dashboard: screenshot("schaeffler-dashboard", 1912, 931),
  features: screenshot("schaeffler-feature-overview-l3", 1914, 937),
  featureDetails: screenshot("schaeffler-feature-details", 1918, 942),
  requirements: screenshot("schaeffler-requirement-selection-l4", 1911, 945),
  verification: screenshot("schaeffler-verify-selected-requirements", 1918, 940),
  chatInitial: screenshot("schaeffler-chat-assistant-initial", 1918, 939),
  chatClarification: screenshot("schaeffler-chat-assistant-clarification", 1918, 940),
  analysisInitial: screenshot("schaeffler-hlr-analysis-initial", 1918, 940),
  analysisCompleted: screenshot("schaeffler-hlr-analysis-completed", 1918, 943),
  matlab: screenshot("schaeffler-code-generation-matlab", 1918, 940),
  robustness: screenshot("schaeffler-model-confidence-robustness", 1918, 940),
  studio: screenshot("schaeffler-ai-studio", 1918, 942),
};

// Crops reference untouched source pixels. Responsive crops change the framing,
// preserving the original interface, terminology, proportions and image quality.
function ScreenshotCrop({ source, crop, mobileCrop, alt, className }: {
  source: Screenshot;
  crop: Crop;
  mobileCrop?: Crop;
  alt: string;
  className?: string;
}) {
  const [x, y, width, height] = crop;
  const [mobileX, mobileY, mobileWidth, mobileHeight] = mobileCrop ?? crop;
  const frameStyle = {
    "--crop-ratio": `${width} / ${height}`,
    "--mobile-crop-ratio": `${mobileWidth} / ${mobileHeight}`,
  } as CSSProperties;
  const imageStyle = {
    "--image-width": `${(source.width / width) * 100}%`,
    "--image-left": `${(-x / width) * 100}%`,
    "--image-top": `${(-y / height) * 100}%`,
    "--mobile-image-width": `${(source.width / mobileWidth) * 100}%`,
    "--mobile-image-left": `${(-mobileX / mobileWidth) * 100}%`,
    "--mobile-image-top": `${(-mobileY / mobileHeight) * 100}%`,
  } as CSSProperties;

  return (
    <div className={[styles.screenshotCrop, className].filter(Boolean).join(" ")} style={frameStyle}>
      <Image src={source.asset.imagePath} alt={alt} width={source.width} height={source.height} unoptimized className={styles.sourceImage} style={imageStyle} />
    </div>
  );
}

function FloatingScreenshot({ children, className, delay = 100 }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={[styles.floatingSurface, className].filter(Boolean).join(" ")} data-sr="true" data-sr-delay={String(delay)}>{children}</div>;
}

function OriginalScreenLink({ source }: { source: Screenshot }) {
  return <a className={styles.originalLink} href={source.asset.imagePath} target="_blank" rel="noreferrer">View original screen <span aria-hidden="true">↗</span><span className={styles.srOnly}> (opens in a new tab)</span></a>;
}

function DiscoveryIcon({ kind }: { kind: "grid" | "layers" | "navigation" }) {
  if (kind === "layers") return <EngineeringIcon kind="layers" />;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "grid" ? <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></> : <path d="m21 3-7 18-4-8-8-4 19-6Zm0 0L10 13" />}
    </svg>
  );
}

const discoveryHighlights = [
  { icon: "grid", label: "Scannable projects" },
  { icon: "layers", label: "Visible project scope" },
  { icon: "navigation", label: "Consistent navigation" },
] as const;

function DiscoveryHighlights() {
  return <ul className={styles.discoveryHighlights}>{discoveryHighlights.map((item) => <li key={item.icon}><span><DiscoveryIcon kind={item.icon} /></span><strong>{item.label}</strong></li>)}</ul>;
}

function DiscoveryMockup() {
  return (
    <figure className={styles.productMockup} aria-label="Project discovery through the original Schaeffler dashboard">
      <div className={styles.discoveryStage}>
        <FloatingScreenshot className={styles.dashboardWindow}>
          <ScreenshotCrop source={screens.dashboard} crop={[0, 0, 1912, 910]} mobileCrop={[0, 0, 1280, 760]} alt="Original project dashboard with persistent navigation, project cards and feature and requirement counts" />
        </FloatingScreenshot>
        <FloatingScreenshot className={styles.primaryProject} delay={170}>
          <ScreenshotCrop source={screens.dashboard} crop={[103, 166, 375, 210]} alt="Single Hydraulic Cylinder Simulation project: 08 Features and 28 Requirements" />
        </FloatingScreenshot>
        <FloatingScreenshot className={styles.secondaryProject} delay={220}>
          <ScreenshotCrop source={screens.dashboard} crop={[499, 168, 373, 209]} alt="Thermal Model Of A House project: 11 Features and 12 Requirements" />
        </FloatingScreenshot>
      </div>
      <figcaption><OriginalScreenLink source={screens.dashboard} /></figcaption>
    </figure>
  );
}

function ContextMockup() {
  return (
    <figure className={styles.productMockup} aria-label="Feature context shown without leaving the original overview">
      <div className={styles.contextStage}>
        <FloatingScreenshot className={styles.featureTable}>
          <ScreenshotCrop source={screens.features} crop={[103, 311, 1226, 478]} mobileCrop={[104, 313, 1030, 404]} alt="Original Feature Overview table with feature IDs, titles, Severity and ASIL classifications" />
        </FloatingScreenshot>
        <FloatingScreenshot className={styles.featureDetail} delay={180}>
          <ScreenshotCrop source={screens.featureDetails} crop={[1413, 100, 469, 282]} alt="Feature FT-001: Zero the value of estimated wheel torque; 14 Requirement; Severity Minor; ASIL Level ASIL_C" />
          <ScreenshotCrop source={screens.featureDetails} crop={[1413, 532, 469, 128]} alt="Original Linked Worked Item context for the selected feature" />
          <ScreenshotCrop source={screens.featureDetails} crop={[1413, 815, 469, 73]} alt="Original Cancel and Go to Requirement actions" />
        </FloatingScreenshot>
      </div>
      <figcaption><OriginalScreenLink source={screens.featureDetails} /></figcaption>
    </figure>
  );
}

function VerificationMockup() {
  return (
    <figure className={styles.productMockup} aria-label="Explicit requirement selection and verification before code generation">
      <div className={styles.verificationStage}>
        <FloatingScreenshot className={styles.requirementTable}>
          <ScreenshotCrop source={screens.requirements} crop={[104, 166, 1195, 611]} mobileCrop={[106, 167, 900, 490]} alt="Original requirements table with selected and unselected checkboxes, requirement IDs and titles" />
        </FloatingScreenshot>
        <FloatingScreenshot className={styles.verificationModal} delay={180}>
          <ScreenshotCrop source={screens.verification} crop={[266, 106, 780, 49]} mobileCrop={[266, 106, 520, 49]} alt="Original Selected Requirement modal for feature FT-001" />
          <ScreenshotCrop source={screens.verification} crop={[277, 165, 830, 143]} mobileCrop={[277, 165, 480, 143]} alt="Selected requirements Req-001 and Req-003 with their original titles, Severity and ASIL values" />
          <ScreenshotCrop source={screens.verification} crop={[279, 507, 780, 143]} mobileCrop={[279, 507, 500, 143]} alt="Generation Guide Instructions field with the original Enter Prompt Guide placeholder" />
          <div className={styles.generateCodeAction}><ScreenshotCrop source={screens.verification} crop={[1427, 774, 206, 47]} alt="Original Generate Code action" /></div>
        </FloatingScreenshot>
      </div>
      <figcaption><OriginalScreenLink source={screens.verification} /></figcaption>
    </figure>
  );
}

function ComponentArrow() {
  return <svg className={styles.componentArrow} viewBox="0 0 30 16" fill="none" aria-hidden="true"><path d="M1 8h26m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function TransparencyMockup() {
  return (
    <figure className={styles.productMockup} aria-label="Visible agent state, hand-off and completion feedback">
      <div className={styles.transparencyStage}>
        <FloatingScreenshot className={styles.transparencyWindow}>
          <ScreenshotCrop source={screens.analysisInitial} crop={[648, 15, 620, 50]} alt="Original Chat Assistant, active HLR Analysis and Code Generation tabs" />
          <div className={styles.handoffComponent}><ScreenshotCrop source={screens.analysisInitial} crop={[436, 151, 1082, 52]} mobileCrop={[436, 151, 760, 52]} alt="Hand off to: High Level Requirement Analysis Agent confirmation" /></div>
          <div className={styles.progressComponent}><ScreenshotCrop source={screens.analysisCompleted} crop={[398, 788, 1208, 57]} mobileCrop={[398, 788, 850, 57]} alt="HLR Analysis Complete — Step 2 of 3 Done, Proceed to Code Generation When Ready" /></div>
        </FloatingScreenshot>
        <div className={styles.transparencyHistory}>
          <FloatingScreenshot className={styles.chatActiveComponent} delay={150}><ScreenshotCrop source={screens.chatInitial} crop={[648, 17, 191, 47]} alt="Original active Chat Assistant tab with its green status indicator" /></FloatingScreenshot>
          <ComponentArrow />
          <FloatingScreenshot className={styles.chatDoneComponent} delay={190}><ScreenshotCrop source={screens.chatClarification} crop={[693, 700, 181, 30]} alt="Original Step 1 of 3 Done message" /></FloatingScreenshot>
          <FloatingScreenshot className={styles.completedComponent} delay={230}><ScreenshotCrop source={screens.analysisCompleted} crop={[1759, 95, 128, 34]} alt="Original Completed status" /></FloatingScreenshot>
        </div>
      </div>
      <figcaption><OriginalScreenLink source={screens.analysisCompleted} /></figcaption>
    </figure>
  );
}

function ConfidenceShowcase() {
  return (
    <figure className={styles.productMockup} aria-label="Example confidence scores with general robustness explanations and guidance">
      <div className={styles.confidenceComponents}>
        <FloatingScreenshot className={styles.scoreComponent}>
          <ScreenshotCrop source={screens.matlab} crop={[457, 641, 271, 27]} alt="Original Model Confidence Scores heading" />
          <ScreenshotCrop source={screens.matlab} crop={[458, 677, 256, 59]} alt="Original Robustness confidence indicator: 50%" />
          <ScreenshotCrop source={screens.matlab} crop={[730, 677, 232, 59]} alt="Original Fairness confidence indicator: 96%" />
        </FloatingScreenshot>
        <FloatingScreenshot className={styles.robustnessComponent} delay={180}>
          <div className={styles.robustnessGauge}>
            <ScreenshotCrop source={screens.robustness} crop={[1389, 81, 175, 29]} alt="Original Robustness metric heading" />
            <ScreenshotCrop source={screens.robustness} crop={[1265, 129, 426, 185]} alt="Original semicircular amber gauge showing an example Robustness value of 50%" />
            <ScreenshotCrop source={screens.robustness} crop={[1265, 325, 425, 210]} alt="General definition: robustness describes handling invalid inputs, edge cases and unexpected failures without crashing, using validation, error handling and fallback mechanisms" />
          </div>
          <div className={styles.robustnessGuidance}>
            <ScreenshotCrop source={screens.robustness} crop={[1279, 560, 410, 254]} alt="General improvement guidance from the original UI: validate inputs and handle edge cases; use proper error and exception handling; add fallback and default values; perform boundary and null checks; handle external failures safely; write tests for failure scenarios" />
          </div>
        </FloatingScreenshot>
      </div>
      <figcaption className={styles.confidenceCaption}>
        <p>50% and 96% are example application confidence values, not independently validated code quality measurements, automotive safety certifications or project impact metrics. The robustness panel offers general guidance, rather than a diagnosis of the score.</p>
        <OriginalScreenLink source={screens.robustness} />
      </figcaption>
    </figure>
  );
}

function StudioShowcase() {
  return (
    <figure className={styles.productMockup} aria-label="AI Studio evaluation modal layered over the code generation workspace">
      <div className={styles.studioStage}>
        <FloatingScreenshot className={styles.codeWorkspace}>
          <ScreenshotCrop source={screens.matlab} crop={[0, 0, 1918, 910]} mobileCrop={[435, 142, 1083, 624]} alt="Original Code Generation workspace behind the dedicated evaluation modal" />
        </FloatingScreenshot>
        <FloatingScreenshot className={styles.studioModal} delay={170}>
          <ScreenshotCrop source={screens.studio} crop={[285, 115, 1349, 274]} mobileCrop={[285, 115, 640, 274]} alt="Original AI Studio modal: Confidence Score and Mind Map tabs, with the original Robustness 50% and Fairness 96% metric cards" />
          <div className={styles.studioCalculation}><ScreenshotCrop source={screens.studio} crop={[748, 787, 421, 20]} alt="Original note: The confidence score is calculated based on the conversation" /></div>
        </FloatingScreenshot>
        <FloatingScreenshot className={styles.studioTabs} delay={230}>
          <ScreenshotCrop source={screens.studio} crop={[296, 174, 330, 44]} alt="Original Confidence Score and Mind Map tabs; no Mind Map content is shown" />
        </FloatingScreenshot>
      </div>
      <figcaption><OriginalScreenLink source={screens.studio} /></figcaption>
    </figure>
  );
}

type Feature = {
  kind: FeatureKind;
  number: string;
  label: string;
  headline: readonly string[];
  description: string;
};

const features: Feature[] = [
  { kind: "discovery", number: "01", label: "Project Discovery", headline: ["Everything in its", "right place."], description: "A structured project workspace that gives engineers an immediate understanding of project scope before diving into technical details." },
  { kind: "context", number: "02", label: "Contextual Exploration", headline: ["More context.", "Fewer detours."], description: "Engineers can explore feature details, safety classifications and linked work items without losing their current place in the workflow." },
  { kind: "verification", number: "03", label: "Requirement Verification", headline: ["You decide what", "AI works on."], description: "Engineers explicitly select, review and contextualise requirements before initiating the AI-assisted workflow." },
  { kind: "transparency", number: "04", label: "AI Transparency", headline: ["No more guessing", "what AI is doing."], description: "Visible agent transitions, progress indicators and completion states make the AI-assisted process easier to follow." },
  { kind: "confidence", number: "05", label: "AI Confidence & Explainability", headline: ["Generating code is one thing.", "Designing for trust is another."], description: "Confidence indicators are accompanied by explanations and improvement suggestions, helping engineers understand what to investigate next." },
  { kind: "studio", number: "06", label: "AI Studio", headline: ["Generation isn't", "the finish line."], description: "A dedicated evaluation workspace brings confidence indicators together, allowing engineers to explore additional information without disrupting their primary workflow." },
];

const mockups = { discovery: DiscoveryMockup, context: ContextMockup, verification: VerificationMockup, transparency: TransparencyMockup, confidence: ConfidenceShowcase, studio: StudioShowcase };

function ProductFeaturePanel({ feature }: { feature: Feature }) {
  const Mockup = mockups[feature.kind];

  return (
    <article className={styles.featurePanel} data-feature={feature.kind} aria-labelledby={`solution-${feature.kind}-heading`} data-sr="true" data-sr-delay="40">
      <div className={styles.featureCopy}>
        <p className={styles.featureLabel}>{feature.number} / {feature.label}</p>
        <h3 id={`solution-${feature.kind}-heading`}>{feature.headline.map((line, index) => <span className={feature.kind === "confidence" && index === 0 ? styles.mutedLine : undefined} key={line}>{line}</span>)}</h3>
        <p className={styles.featureDescription}>{feature.description}</p>
        {feature.kind === "discovery" && <DiscoveryHighlights />}
        {feature.kind === "confidence" && <p className={styles.confidenceTakeaway}>A score should start a conversation, not end one.</p>}
      </div>
      <Mockup />
    </article>
  );
}

export default function SchaefflerDesignSolutionSection() {
  return (
    <section id="design-solution" tabIndex={-1} className={styles.section} aria-labelledby="design-solution-heading">
      <div className={styles.container}>
        <SectionLabel number="10" title="The Design Solution" />
        <h2 id="design-solution-heading" className={styles.sectionHeadline} data-sr="true" data-sr-delay="80"><span className={styles.mutedLine}>Enough about the thinking.</span><span>Let&apos;s see it in action.</span></h2>
        <div className={styles.sectionIntro} data-sr="true" data-sr-delay="140">
          <p>Every interaction was designed with a purpose — to simplify engineering complexity, reduce unnecessary friction and make AI-assisted decisions more understandable.</p>
          <p>Here&apos;s how those design decisions come together in the final product experience.</p>
        </div>
        <div className={styles.bentoGrid}>
          {features.map((feature) => <ProductFeaturePanel feature={feature} key={feature.kind} />)}
        </div>
        <div className={styles.closingStrip} data-sr="true" data-sr-delay="60">
          <span><EngineeringIcon kind="refresh" /></span>
          <p><strong>Review. Understand. Refine.</strong><span>A continuous engineering experience instead of a one-time AI generation task.</span></p>
        </div>
      </div>
    </section>
  );
}
