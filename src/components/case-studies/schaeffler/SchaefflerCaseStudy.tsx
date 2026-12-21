import Image from "next/image";
import Link from "next/link";
import { schaefflerProjectConfig, schaefflerScreens } from "@/lib/schaeffler-assets";
import { resolveSchaefflerPrototype } from "@/lib/schaeffler-prototype";
import SchaefflerPrototypeLauncher from "./SchaefflerPrototypeLauncher";
import styles from "./SchaefflerCaseStudy.module.css";

const prototype = resolveSchaefflerPrototype(
  schaefflerProjectConfig.prototypeUrl,
  schaefflerProjectConfig.prototypeEmbedEnabled,
);

type Crop = [left: number, top: number, width: number, height: number];
type ScreenId = (typeof schaefflerScreens)[number]["id"];

function screen(id: ScreenId) {
  const asset = schaefflerScreens.find((item) => item.id === id);
  if (!asset) throw new Error(`Missing Schaeffler screen: ${id}`);
  return asset.imagePath;
}

const screens = {
  selection: screen("schaeffler-requirement-selection-l4"),
  review: screen("schaeffler-verify-selected-requirements"),
  brief: screen("schaeffler-chat-assistant-initial"),
  chat: screen("schaeffler-chat-assistant-clarification"),
  assumptions: screen("schaeffler-hlr-analysis-initial"),
  analysis: screen("schaeffler-hlr-analysis-completed"),
  robustness: screen("schaeffler-model-confidence-robustness"),
};

// Frame the relevant part of the original screenshot in source pixels.
// Each figure also links to the complete, uncropped screen.
function Detail({
  src, alt, size = [1918, 940], crop,
}: {
  src: string;
  alt: string;
  size?: [width: number, height: number];
  crop: Crop;
}) {
  const [sourceWidth, sourceHeight] = size;
  const [left, top, width, height] = crop;
  return (
    <span className={styles.detail} style={{ aspectRatio: `${width} / ${height}` }}>
      <Image
        src={src}
        alt={alt}
        width={sourceWidth}
        height={sourceHeight}
        unoptimized
        style={{
          width: `${(sourceWidth / width) * 100}%`,
          left: `${(-left / width) * 100}%`,
          top: `${(-top / height) * 100}%`,
        }}
      />
    </span>
  );
}

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroCopy}>
        <p className={styles.brand}>
          <span className={styles.brandMark}>
            <Image src="/assets/schaeffler-logo.svg" alt="Schaeffler" width={285} height={32} unoptimized />
          </span>
          <span>AI MBD</span>
        </p>
        <h1 id="schaeffler-heading">When is a requirement <em>ready for code?</em></h1>
        <p className={styles.lead}>
          As a UX designer on Schaeffler’s AI MBD app, I replaced a lengthy form
          with a chat that asks automotive engineers for missing details before generating code.
        </p>
        <div className={styles.actions}>
          <a href="#design-solution">See the design <span aria-hidden="true">↓</span></a>
          <span>3 min read</span>
        </div>
      </div>
      <div className={styles.tabletCrop}>
        <Image
          className={styles.cover}
          src="/assets/schaeffler-mbd-tablet.webp"
          alt="Tablet showing open questions in Schaeffler’s requirement analysis."
          width={3840}
          height={2532}
          sizes="(max-width: 850px) min(125vw, 800px), min(73vw, 950px)"
          priority
        />
      </div>
    </header>
  );
}

function Brief() {
  return (
    <section id="project-context" className={styles.row} aria-labelledby="brief-heading">
      <div className={styles.copy}>
        <p className={styles.label}>The problem</p>
        <h2 id="brief-heading">Two missing numbers</h2>
        <p>
          At Schaeffler, engineers turn written requirements into Simulink models to test
          how a vehicle system should behave. Sometimes a crucial detail lives in
          another document or in a colleague’s head.
        </p>
        <p>
          Take the signal in this sample requirement. The brief says to check whether
          it falls within a range, but leaves out both limits.
        </p>
        <p id="design-challenge">
          <strong>How could I get those two numbers</strong> without making someone
          type out everything they’d already written?
        </p>
      </div>
      <figure className={styles.signal}>
        <figcaption>Sample requirement <a href={screens.brief} target="_blank" rel="noreferrer">View original ↗</a></figcaption>
        <blockquote>“…within the <mark>specified boundary</mark>…”</blockquote>
        <div className={styles.graph} role="img" aria-label="Illustration of a signal with both the upper and lower limits unspecified.">
          <div>Upper limit <b>?</b></div>
          <svg viewBox="0 0 480 100" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 50 C20 50 20 2 40 2 S60 98 80 98 S100 2 120 2 S140 98 160 98 S180 2 200 2 S220 98 240 98 S260 2 280 2 S300 98 320 98 S340 2 360 2 S380 98 400 98 S420 2 440 2 S460 50 480 50" vectorEffect="non-scaling-stroke" />
          </svg>
          <div>Lower limit <b>?</b></div>
        </div>
      </figure>
    </section>
  );
}

function Selection() {
  return (
    <section id="workflow-transformation" className={styles.row} aria-labelledby="selection-heading">
      <div className={styles.copy}>
        <p className={styles.label}>02 / Selection</p>
        <h2 id="selection-heading">Why I kept one extra click</h2>
        <p>
          Once we cut down on typing, I had to decide how much review to keep.
          In this example, the engineer picks five requirements from a list
          of 23 before starting the chat.
        </p>
        <p>
          I kept a step that brings just those five rows together. It costs a click,
          but the engineer can spot a stray selection or add instructions without
          scanning the whole table again.
        </p>
      </div>
      <figure>
        <div className={styles.compare}>
          <a href={screens.selection} target="_blank" rel="noreferrer">
            <span>Full list <span aria-hidden="true">↗</span></span>
            <span className={styles.listCrop}>
              <Detail src={screens.selection} size={[1911, 945]} crop={[104, 168, 596, 612]}
                alt="Five rows checked among the first eight requirements in the original list." />
            </span>
          </a>
          <a href={screens.review} target="_blank" rel="noreferrer">
            <span>Review <span aria-hidden="true">↗</span></span>
            <span className={styles.listCrop}>
              <Detail src={screens.review} crop={[267, 107, 540, 555]}
                alt="The review groups requirements 001, 003, 004, 005 and 008 above the instruction field." />
            </span>
          </a>
        </div>
        <figcaption className={styles.caption}>
          Look at Req-008. It’s easy to miss below two unchecked rows.
          In the review, it sits directly under Req-005.
        </figcaption>
      </figure>
    </section>
  );
}

function Clarification() {
  return (
    <section id="ai-agents" className={styles.iteration} aria-labelledby="clarification-heading">
      <div className={styles.intro}>
        <div>
          <p className={styles.label}>01 / Feedback</p>
          <h2 id="clarification-heading">My first version asked for too much up front</h2>
        </div>
        <div className={styles.copy}>
          <p>
            I started with a form. Giving each parameter its own field seemed like
            a good way to get precise inputs. The feedback was that filling everything
            in by hand took too long.
          </p>
          <p>
            We switched to chat. An engineer could start with the requirement as
            written, then answer questions about the gaps. Here’s what that meant
            for those missing limits.
          </p>
        </div>
      </div>
      <figure>
        <div className={styles.versions}>
          <div>
            <p>First version <span>Form sketch</span></p>
            <div className={styles.fields} aria-hidden="true">
              <i /><i /><i />
            </div>
          </div>
          <span className={styles.arrow} aria-hidden="true">→</span>
          <a className={styles.chatVersion} href={screens.chat} target="_blank" rel="noreferrer">
            <p>Revised version <span>View chat ↗</span></p>
            <blockquote>“What are the exact upper and lower limits for signal validity?”</blockquote>
          </a>
        </div>
        <figcaption className={styles.caption}>
          I also gave <a href={screens.assumptions} target="_blank" rel="noreferrer">assumptions ↗</a> their
          own heading. That’s where the engineer can check the AI’s guess about
          the shape of the signal.
        </figcaption>
      </figure>
    </section>
  );
}

const notes: { title: string; copy: string; x: number; y: number; detail: Crop }[] = [
  {
    title: "Open questions",
    copy: "The analysis asks about the limits again so an engineer who skipped the question in chat can still catch it.",
    x: 21, y: 21, detail: [449, 149, 664, 53],
  },
  {
    title: "Output choice",
    copy: "An engineer might only want to plot the signal. I let them request a plot, MATLAB code or both.",
    x: 57, y: 72, detail: [446, 642, 612, 70],
  },
  {
    title: "A way back",
    copy: "I put “Back To Chat” beside “Generate Code” so the engineer can go back and supply those limits.",
    x: 64, y: 92, detail: [1276, 833, 331, 62],
  },
];

function Analysis() {
  return (
    <section id="design-solution" className={styles.analysis} aria-labelledby="analysis-heading">
      <div className={styles.intro}>
        <div>
          <p className={styles.label}>03 / Final design</p>
          <h2 id="analysis-heading">Who decides when to generate code?</h2>
        </div>
        <p>
          The AI can finish its analysis while an engineer is still waiting for
          answers. I made code generation a separate action so the engineer could
          decide whether to proceed.
        </p>
      </div>
      <figure>
        <div className={styles.stage}>
          <a className={styles.annotated} href={screens.analysis} target="_blank" rel="noreferrer">
            <Image src={screens.analysis} width={1918} height={943} unoptimized
              alt="Full analysis screen with three open questions, output options and controls to return to chat or generate code." />
            {notes.map(({ title, x, y }, index) => (
              <span key={title} aria-hidden="true" className={styles.pin} style={{ left: x + "%", top: y + "%" }}>
                {index + 1}
              </span>
            ))}
          </a>
        </div>
        <figcaption>
          <ol className={styles.notes}>
            {notes.map(({ title, copy, detail }, index) => (
              <li key={title}>
                <span className={styles.pin} aria-hidden="true">{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <a className={styles.closeup} href={screens.analysis} target="_blank" rel="noreferrer"
                    aria-label={`View ${title.toLowerCase()} in the full analysis screen`}>
                    <Detail src={screens.analysis} size={[1918, 943]} crop={detail} alt="" />
                  </a>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </figcaption>
      </figure>
      <div className={styles.links}>
        <a href={screens.analysis} target="_blank" rel="noreferrer">View full screen ↗</a>
        {prototype && (
          <div id="interactive-prototype">
            <SchaefflerPrototypeLauncher prototype={prototype} compact />
          </div>
        )}
      </div>
    </section>
  );
}

function CodeReview() {
  return (
    <section className={styles.row} aria-labelledby="review-heading">
      <div className={styles.copy}>
        <p className={styles.label}>04 / Code review</p>
        <h2 id="review-heading">What should I check first?</h2>
        <p>
          Under the generated MATLAB code, the design shows a robustness score of
          50%. That number alone wouldn’t tell me what might break.
        </p>
        <p>
          I added a panel that explains the score and suggests checks, such as
          testing invalid inputs. For the signal example, I’d want to know what
          the code does with a value just outside the agreed range.
        </p>
      </div>
      <figure>
        <a href={screens.robustness} target="_blank" rel="noreferrer" className={styles.review}>
          <Detail src={screens.robustness} crop={[448, 302, 764, 458]}
            alt="Generated MATLAB code with robustness and fairness indicators underneath." />
          <Detail src={screens.robustness} crop={[1245, 51, 466, 838]}
            alt="The robustness panel defines the term and suggests checks for invalid inputs, failures and boundary conditions." />
        </a>
        <figcaption className={styles.caption}>
          The scores are sample values in the interface.
          {" "}<a href={screens.robustness} target="_blank" rel="noreferrer">View panel ↗</a>
        </figcaption>
      </figure>
    </section>
  );
}

function Outcome() {
  return (
    <section id="results-impact" className={styles.ending} aria-labelledby="outcome-heading">
      <div className={styles.row}>
        <div className={styles.copy}>
          <p className={styles.label}>Outcome</p>
          <h2 id="outcome-heading">Three open questions and a green tick</h2>
          <p>
            We saw accuracy improve in later iterations. I don’t have figures for
            that change or a time comparison with the original form.
          </p>
          <p>
            Looking back, I made one thing too easy to miss. I gave “Completed”
            a bright green tick, but left the three unanswered questions in
            section 10 of the analysis.
          </p>
        </div>
        <figure className={styles.revision}>
          <figcaption>What I’d change</figcaption>
          <div><span>Original status</span><strong className={styles.complete}><span aria-hidden="true">✓</span> Completed</strong></div>
          <div><span>Proposed wording</span><strong>Analysis finished with <em>3 open questions</em></strong></div>
        </figure>
      </div>
      <div className={styles.reflection}>
        <h3>I’d test that label first.</h3>
        <p>
          I’d put the open questions beside the action and give an engineer the same
          incomplete brief. Before mentioning the missing limits, I’d ask them to
          walk me through their next move.
        </p>
        <p>
          I’d watch for the moment they notice the gap. If they only catch it
          while reading the generated code, I’ve asked the question too late.
        </p>
      </div>
      <Link className={styles.back} href="/#portfolio">← Back to selected work</Link>
    </section>
  );
}

export default function SchaefflerCaseStudy() {
  return (
    <article className={styles.study} aria-labelledby="schaeffler-heading">
      <Hero />
      <Brief />
      <Clarification />
      <Selection />
      <Analysis />
      <CodeReview />
      <Outcome />
    </article>
  );
}
