import type { CSSProperties } from "react";
import Image from "next/image";
import { schaefflerScreens, type SchaefflerScreenAsset } from "@/lib/schaeffler-assets";
import { SectionLabel } from "./SchaefflerOverviewSections";
import EngineeringIcon, { type EngineeringIconKind } from "./SchaefflerEngineeringIcon";
import styles from "./SchaefflerAgentShowcaseSection.module.css";

type ScreenId = (typeof schaefflerScreens)[number]["id"];
type ScreenshotSource = { asset: SchaefflerScreenAsset; height: number };

function screen(id: ScreenId, height: number): ScreenshotSource {
  const asset = schaefflerScreens.find((item) => item.id === id);
  if (!asset) throw new Error(`Missing Schaeffler screen configuration: ${id}`);
  return { asset, height };
}

const screenshots = {
  chatInitial: screen("schaeffler-chat-assistant-initial", 939),
  chatClarification: screen("schaeffler-chat-assistant-clarification", 940),
  analysisInitial: screen("schaeffler-hlr-analysis-initial", 940),
  analysisCompleted: screen("schaeffler-hlr-analysis-completed", 943),
  plotting: screen("schaeffler-code-generation-plotting", 942),
  matlab: screen("schaeffler-code-generation-matlab", 940),
};

type AgentKind = "chat" | "analysis" | "generation";
type Agent = {
  kind: AgentKind;
  number: string;
  name: string;
  icon: EngineeringIconKind;
  headline: string;
  description: string;
  checkpoint: string;
  original: ScreenshotSource;
};

const agents: Agent[] = [
  {
    kind: "chat",
    number: "01",
    name: "Chat Assistant",
    icon: "chat",
    headline: "Ask before assuming.",
    description: "Understands engineering intent, identifies missing information and helps engineers clarify requirements through conversation.",
    checkpoint: "Clarify and proceed.",
    original: screenshots.chatClarification,
  },
  {
    kind: "analysis",
    number: "02",
    name: "HLR Analysis",
    icon: "brain",
    headline: "Turn ambiguity into clarity.",
    description: "Transforms clarified engineering requirements into structured specifications, assumptions and Simulink block paths.",
    checkpoint: "Review and select output.",
    original: screenshots.analysisCompleted,
  },
  {
    kind: "generation",
    number: "03",
    name: "Code Generation",
    icon: "code",
    headline: "Generate. Evaluate. Refine.",
    description: "Generates plotting and MATLAB/Simulink code, accompanied by confidence indicators and opportunities for further refinement.",
    checkpoint: "Evaluate the output and refine.",
    original: screenshots.matlab,
  },
];

// Coordinates reference the untouched 1918px-wide source screenshots.
// CSS crops keep the original pixels and technical content; no UI is recreated.
function ScreenshotCrop({
  source,
  crop,
  mobileCrop,
  alt,
  className,
}: {
  source: ScreenshotSource;
  crop: readonly [x: number, y: number, width: number, height: number];
  mobileCrop?: readonly [x: number, y: number, width: number, height: number];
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
    "--image-width": `${(1918 / width) * 100}%`,
    "--image-left": `${(-x / width) * 100}%`,
    "--image-top": `${(-y / height) * 100}%`,
    "--mobile-image-width": `${(1918 / mobileWidth) * 100}%`,
    "--mobile-image-left": `${(-mobileX / mobileWidth) * 100}%`,
    "--mobile-image-top": `${(-mobileY / mobileHeight) * 100}%`,
  } as CSSProperties;

  return (
    <div className={[styles.screenshotCrop, className].filter(Boolean).join(" ")} style={frameStyle}>
      <Image src={source.asset.imagePath} alt={alt} width={1918} height={source.height} unoptimized style={imageStyle} className={styles.sourceImage} />
    </div>
  );
}

function HumanCheckpoint({ children }: { children: string }) {
  return (
    <div className={styles.humanCheckpoint}>
      <span className={styles.checkpointIcon}><EngineeringIcon kind="user" /></span>
      <p><span>Human Checkpoint</span><strong>{children}</strong></p>
    </div>
  );
}

function ChatMockup() {
  return (
    <>
      <div className={styles.chatContextLayer}>
        <ScreenshotCrop source={screenshots.chatInitial} crop={[905, 168, 694, 129]} alt="Original engineering input describing signal acquisition, downsampling and noise filtering" />
      </div>
      <div className={styles.chatMainLayer}>
        <ScreenshotCrop source={screenshots.chatClarification} crop={[437, 201, 1080, 274]} mobileCrop={[452, 205, 540, 200]} alt="Chat Assistant clarifies signal characteristics, noise profile, boundary specifications and filtering requirements" />
        <ScreenshotCrop source={screenshots.chatClarification} crop={[396, 684, 1214, 212]} mobileCrop={[397, 684, 650, 212]} alt="Step 1 of 3 complete, with original quick-reply suggestions, chat input and Proceed to Step 2 control" className={styles.chatControls} />
      </div>
    </>
  );
}

function AnalysisMockup() {
  return (
    <>
      <div className={styles.analysisMainLayer}>
        <ScreenshotCrop source={screenshots.analysisInitial} crop={[436, 150, 1083, 606]} mobileCrop={[443, 150, 650, 606]} alt="Original hand-off from Chat Assistant to HLR Analysis, followed by system context, operational scenarios, assumptions and preconditions" />
      </div>
      <div className={styles.analysisOutputLayer}>
        <ScreenshotCrop source={screenshots.analysisCompleted} crop={[437, 513, 1081, 202]} mobileCrop={[455, 513, 650, 202]} alt="Completed HLR analysis with its application confidence indicator and original Plotting, MATLAB Code and Both output selections" />
      </div>
      <div className={styles.analysisProgressLayer}>
        <ScreenshotCrop source={screenshots.analysisCompleted} crop={[397, 788, 1210, 109]} mobileCrop={[397, 788, 850, 109]} alt="HLR Analysis complete: Step 2 of 3 done, with Back to Chat and Generate Code controls" />
      </div>
    </>
  );
}

function GenerationMockup() {
  return (
    <>
      <div className={styles.generationMainLayer}>
        <ScreenshotCrop source={screenshots.matlab} crop={[437, 143, 1080, 623]} mobileCrop={[458, 265, 500, 360]} alt="Original generated MATLAB and Simulink code with model confidence scores below the code" />
      </div>
      <div className={styles.generationStatusLayer}>
        <ScreenshotCrop source={screenshots.matlab} crop={[1759, 94, 128, 34]} alt="Original completed generation status" />
      </div>
      <div className={styles.copyCodeLayer}>
        <ScreenshotCrop source={screenshots.plotting} crop={[1354, 445, 122, 39]} alt="Copy Code control from the original plotting code interface" />
      </div>
      <div className={styles.confidenceLayer}>
        <ScreenshotCrop source={screenshots.matlab} crop={[457, 638, 506, 100]} alt="Illustrative application confidence scores: Robustness 50%, Fairness 96%" />
      </div>
    </>
  );
}

function AgentMockup({ agent }: { agent: Agent }) {
  return (
    <figure className={styles.agentMockup} aria-label={`${agent.name} product interface`} data-sr="true" data-sr-delay="120">
      <div className={styles.mockupStage} data-agent={agent.kind}>
        {agent.kind === "chat" && <ChatMockup />}
        {agent.kind === "analysis" && <AnalysisMockup />}
        {agent.kind === "generation" && <GenerationMockup />}
      </div>
      <figcaption className={styles.mockupCaption}>
        {agent.kind === "generation" && <p>Robustness 50% · Fairness 96% are illustrative application scores, not verified code correctness, safety certifications or project impact metrics.</p>}
        <a href={agent.original.asset.imagePath} target="_blank" rel="noreferrer">View original screen <span aria-hidden="true">↗</span><span className={styles.srOnly}> (opens in a new tab)</span></a>
      </figcaption>
    </figure>
  );
}

function AgentShowcase({ agent }: { agent: Agent }) {
  return (
    <article className={styles.agentPanel} data-agent={agent.kind} aria-labelledby={`agent-${agent.number}-heading`}>
      <div className={styles.agentContent} data-sr="true" data-sr-delay="60">
        <span className={styles.agentIcon}><EngineeringIcon kind={agent.icon} /></span>
        <div className={styles.agentCopy}>
          <p className={styles.agentLabel}>Agent {agent.number} / {agent.name}</p>
          <h3 id={`agent-${agent.number}-heading`}>{agent.headline}</h3>
          <p className={styles.agentDescription}>{agent.description}</p>
          <HumanCheckpoint>{agent.checkpoint}</HumanCheckpoint>
        </div>
      </div>
      <AgentMockup agent={agent} />
    </article>
  );
}

export default function SchaefflerAgentShowcaseSection() {
  return (
    <section id="ai-agents" tabIndex={-1} className={styles.section} aria-labelledby="ai-agents-heading">
      <div className={styles.container}>
        <SectionLabel number="09" title="The Three AI Agents" />
        <h2 id="ai-agents-heading" className={styles.sectionHeadline} data-sr="true" data-sr-delay="80"><span className={styles.mutedLine}>Three intelligent agents.</span><span>One human in control.</span></h2>
        <div className={styles.agentPanels}>
          {agents.map((agent) => <AgentShowcase agent={agent} key={agent.kind} />)}
        </div>
      </div>
    </section>
  );
}
