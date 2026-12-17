import Image from "next/image";
import { schaefflerProjectConfig, schaefflerScreens } from "@/lib/schaeffler-assets";
import { resolveSchaefflerPrototype } from "@/lib/schaeffler-prototype";
import { SectionLabel } from "./SchaefflerOverviewSections";
import EngineeringIcon, { type EngineeringIconKind } from "./SchaefflerEngineeringIcon";
import SchaefflerPrototypeLauncher from "./SchaefflerPrototypeLauncher";
import styles from "./SchaefflerInteractivePrototypeSection.module.css";

function MetadataIcon({ kind }: { kind: "desktop" | "interactive" | "workflow" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "desktop" && <><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></>}
      {kind === "interactive" && <><path d="m8 7 11 8-5 1-3 5L8 7Zm-3-3L3 2m9 1 1-2M4 10l-3 1" /></>}
      {kind === "workflow" && <><rect x="2" y="3" width="6" height="6" rx="1.5" /><rect x="16" y="15" width="6" height="6" rx="1.5" /><path d="M8 6h9a2 2 0 0 1 2 2v7M2 18h8m-3-3 3 3-3 3" /></>}
    </svg>
  );
}

const metadata = [
  { icon: "desktop", title: "Desktop", detail: "Optimised experience" },
  { icon: "interactive", title: "Interactive", detail: "Guided walkthrough" },
  { icon: "workflow", title: "End to end", detail: "Engineering workflow" },
] as const;

const journey: { number: string; title: string; detail: string; icon: EngineeringIconKind }[] = [
  { number: "01", title: "Discover", detail: "Select a project.", icon: "folder" },
  { number: "02", title: "Select", detail: "Verify requirements.", icon: "checklist" },
  { number: "03", title: "Collaborate", detail: "Explore AI agents.", icon: "chat" },
  { number: "04", title: "Generate", detail: "Review outputs.", icon: "code" },
];

export default function SchaefflerInteractivePrototypeSection() {
  const dashboard = schaefflerScreens.find((screen) => screen.id === "schaeffler-dashboard")!;
  const prototype = resolveSchaefflerPrototype(schaefflerProjectConfig.prototypeUrl, schaefflerProjectConfig.prototypeEmbedEnabled);

  return (
    <section id="interactive-prototype" tabIndex={-1} className={styles.section} aria-labelledby="interactive-prototype-heading">
      <div className={styles.container}>
        <SectionLabel number="11" title="Interactive Prototype" />
        <h2 id="interactive-prototype-heading" className={styles.sectionHeadline} data-sr="true" data-sr-delay="80"><span className={styles.mutedLine}>Enough looking.</span><span>Try it yourself.</span></h2>
        <p className={styles.sectionIntro} data-sr="true" data-sr-delay="140">Step into the shoes of a Model-Based Design Engineer and experience how complex engineering requirements move through three specialised AI agents — from requirement selection to code generation.</p>

        <div className={styles.showcase}>
          <SchaefflerPrototypeLauncher prototype={prototype}>
            <div className={styles.desktopFrame}>
              <div className={styles.browserChrome} aria-hidden="true"><span className={styles.windowDots}><i /><i /><i /></span><span>Schaeffler · AI MBD</span><span className={styles.chromeSpacer} /></div>
              <Image src={dashboard.imagePath} alt={dashboard.alt} width={1912} height={931} unoptimized className={styles.dashboardImage} />
            </div>
          </SchaefflerPrototypeLauncher>

          <dl className={styles.prototypeMetadata} aria-label="Prototype experience">
            {metadata.map((item) => <div className={styles.metadataItem} key={item.title}><dt><span className={styles.metadataIcon}><MetadataIcon kind={item.icon} /></span>{item.title}</dt><dd>{item.detail}</dd></div>)}
          </dl>
        </div>

        <ol className={styles.prototypeJourney} aria-label="Prototype journey">
          {journey.map((stage, index) => <li className={styles.journeyStage} key={stage.number} data-sr="true" data-sr-delay={String(60 + index * 50)}><span className={styles.journeyIcon}><EngineeringIcon kind={stage.icon} /></span><div><p className={styles.journeyTitle}><span>{stage.number}</span><span aria-hidden="true">—</span>{stage.title}</p><p className={styles.journeyDetail}>{stage.detail}</p></div>{index < journey.length - 1 && <svg className={styles.journeyArrow} viewBox="0 0 32 14" fill="none" aria-hidden="true"><path d="M1 7h28m-6-5 6 5-6 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>}</li>)}
        </ol>
      </div>
    </section>
  );
}
