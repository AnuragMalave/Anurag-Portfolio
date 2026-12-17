export type InsightIllustrationKind = "context" | "clarification" | "transparency" | "trust" | "human-agency";

export function PersonaAvatar() {
  return (
    <svg viewBox="0 0 280 350" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="omkar-backdrop" x1="24" y1="0" x2="280" y2="350" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e6eee8" />
          <stop offset="1" stopColor="#bccfc2" />
        </linearGradient>
        <linearGradient id="omkar-shirt" x1="60" y1="233" x2="224" y2="350" gradientUnits="userSpaceOnUse">
          <stop stopColor="#749480" />
          <stop offset="1" stopColor="#4e705c" />
        </linearGradient>
        <linearGradient id="omkar-face" x1="100" y1="96" x2="182" y2="222" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c7d3c9" />
          <stop offset="1" stopColor="#a6b9ab" />
        </linearGradient>
      </defs>
      <path fill="url(#omkar-backdrop)" d="M0 0h280v350H0z" />
      <g stroke="#fff" opacity=".22">
        <path d="M35 0v350M245 0v350M0 55h280M0 295h280" />
        <circle cx="140" cy="145" r="106" />
        <circle cx="140" cy="145" r="82" />
      </g>
      <ellipse cx="140" cy="337" rx="106" ry="24" fill="#425c4c" opacity=".08" />
      <path d="M33 350v-45c0-41 29-69 72-79h70c43 10 72 38 72 79v45H33Z" fill="url(#omkar-shirt)" />
      <path d="M115 202h50v35c-12 20-38 20-50 0v-35Z" fill="#a6b9ab" />
      <path d="m113 228 27 24 27-24 17 11-15 47-29-34-29 34-15-47 17-11Z" fill="#91ab99" />
      <path d="M140 254v96" stroke="#bbcdc0" strokeWidth="1.2" opacity=".65" />
      <path d="M88 130c0-34 21-59 52-59s52 25 52 59v30c0 36-24 64-52 64s-52-28-52-64v-30Z" fill="url(#omkar-face)" />
      <path d="M87 142c-14-37-4-68 25-78 12-13 39-16 60-4 29 4 38 32 23 80l-10-24-5-29c-22 15-47 13-69 10l-11 21-3 24H87Z" fill="#4a6253" />
      <path d="M89 145h15m72 0h15m-59 0h16" stroke="#5a7162" strokeWidth="3" strokeLinecap="round" />
      <rect x="100" y="132" width="32" height="25" rx="8" stroke="#5a7162" strokeWidth="3" />
      <rect x="148" y="132" width="32" height="25" rx="8" stroke="#5a7162" strokeWidth="3" />
      <path d="M127 185c8 6 18 6 26 0" stroke="#819989" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M65 305v45m150-45v45m-38-47h23" stroke="#bbcdc0" strokeWidth="1.2" opacity=".45" />
      <g fill="#bbcdc0">
        <circle cx="148" cy="282" r="2" />
        <circle cx="148" cy="311" r="2" />
        <circle cx="148" cy="340" r="2" />
      </g>
    </svg>
  );
}

function ContextDrawing({ shadow, green, paper }: { shadow: string; green: string; paper: string }) {
  return (
    <>
      <ellipse cx="164" cy="149" rx="102" ry="9" fill="#4b8a61" opacity=".1" />
      <g filter={shadow}>
        <g transform="rotate(-8 135 84)">
          <rect x="70" y="29" width="123" height="105" rx="7" fill="#a8ddbc" />
          <rect x="78" y="37" width="120" height="103" rx="6" fill={paper} stroke="#d3e5d9" />
          <path d="M91 52h46m-46 13h81m-81 12h70" stroke="#b9d3c2" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g transform="rotate(-4 161 96)">
          <rect x="92" y="46" width="126" height="101" rx="7" fill={paper} stroke="#d4e7da" />
          <path d="M106 61h47m-47 12h83m-83 12h70" stroke="#bdd5c5" strokeWidth="3" strokeLinecap="round" />
        </g>
        <path d="M111 78a8 8 0 0 1 8-8h39l13 12h66a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8H119a8 8 0 0 1-8-8V78Z" fill={green} stroke="#58b67c" />
        <path d="M113 88h130" stroke="#b5e7c6" strokeWidth="1.5" opacity=".7" />
        <g stroke="#fff" strokeWidth="2.3" strokeLinejoin="round">
          <path d="M173 103h12v10h-12zM158 129h12v10h-12zM188 129h12v10h-12z" fill="#fff" fillOpacity=".12" />
          <path d="M179 113v8m-15 8v-8h30v8" />
        </g>
      </g>
    </>
  );
}

function ClarificationDrawing({ shadow, paper }: { shadow: string; paper: string }) {
  return (
    <>
      <ellipse cx="161" cy="148" rx="100" ry="9" fill="#6688b2" opacity=".09" />
      <g filter={shadow}>
        <path d="M71 65h73a14 14 0 0 1 14 14v37a14 14 0 0 1-14 14H96l-19 15 2-15h-8a14 14 0 0 1-14-14V79a14 14 0 0 1 14-14Z" fill={paper} stroke="#d1e0ef" />
        <path d="M224 28c30 0 52 20 52 45 0 24-23 44-52 44h-10l-23 15 4-23c-14-8-23-21-23-36 0-25 23-45 52-45Z" fill={paper} stroke="#e0e9f3" />
      </g>
      <g fill="#7b9ec7">
        <circle cx="84" cy="98" r="5" />
        <circle cx="107" cy="98" r="5" />
        <circle cx="130" cy="98" r="5" />
      </g>
      <path d="M213 60c0-15 25-16 25-2 0 10-14 10-14 21" fill="none" stroke="#7b9ec7" strokeWidth="7" strokeLinecap="round" />
      <circle cx="224" cy="93" r="4" fill="#7b9ec7" />
    </>
  );
}

function TransparencyDrawing({ shadow, purple, paper }: { shadow: string; purple: string; paper: string }) {
  return (
    <>
      <ellipse cx="161" cy="155" rx="106" ry="9" fill="#8f79b5" opacity=".09" />
      <g stroke="#b19acb" strokeWidth="2" strokeDasharray="3 4" fill="none" strokeLinecap="round">
        <path d="M132 64H81v43m107-43h51v43M160 88v49" />
      </g>
      <g stroke="#b39bce" strokeWidth="3" strokeLinecap="round">
        <path d="M142 29v-8m12 8v-8m12 8v-8m12 8v-8M142 92v7m12-7v7m12-7v7m12-7v7M130 43h-8m8 12h-8m8 12h-8m8 12h-8m66-36h-8m8 12h-8m8 12h-8m8 12h-8" />
      </g>
      <g filter={shadow}>
        <rect x="130" y="29" width="60" height="63" rx="10" fill={purple} stroke="#a891c2" />
        <g stroke="#c9bade" strokeWidth="1.1" strokeLinejoin="round">
          <path d="m54 117 27-13 28 13v29l-28 13-27-13v-29Z" fill={paper} />
          <path d="m54 117 27 14 28-14m-28 14v28" />
          <path d="m212 117 27-13 28 13v29l-28 13-27-13v-29Z" fill={paper} />
          <path d="m212 117 27 14 28-14m-28 14v28" />
        </g>
        <circle cx="160" cy="140" r="10" fill={paper} stroke="#c9bade" />
      </g>
      <g fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="m142 73 9-25 9 25m-15-8h12m17-17v25" />
      </g>
      <g fill="#ac91c8">
        <circle cx="81" cy="104" r="3" />
        <circle cx="239" cy="104" r="3" />
        <circle cx="160" cy="140" r="3" />
      </g>
    </>
  );
}

function TrustDrawing({ shadow, green, paper }: { shadow: string; green: string; paper: string }) {
  return (
    <>
      <ellipse cx="165" cy="149" rx="122" ry="9" fill="#9e8d6d" opacity=".09" />
      <g filter={shadow}>
        <path d="M33 136v-9a80 80 0 0 1 160 0v9H33Z" fill={paper} stroke="#e0e4d8" />
        <path d="M51 124a62 62 0 0 1 124 0" fill="none" stroke="#d9ebdf" strokeWidth="21" />
        <path d="M51 124a62 62 0 0 1 124 0" fill="none" stroke={green} strokeWidth="21" strokeDasharray="27 3" />
        <path d="m113 124 37-39" stroke="#238f4d" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="113" cy="124" r="7" fill="#238f4d" />
        <rect x="183" y="54" width="100" height="95" rx="10" fill={paper} stroke="#e8e4db" />
      </g>
      {[75, 99, 123].map((y) => (
        <g key={y} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <rect x="198" y={y - 5} width="11" height="11" rx="2" stroke="#65a17a" strokeWidth="1.3" />
          <path d={`m201 ${y} 3 3 6-8`} stroke="#008c40" strokeWidth="1.6" />
          <path d={`M219 ${y - 2}h48`} stroke="#b6bdbb" strokeWidth="3" />
          <path d={`M219 ${y + 4}h33`} stroke="#d5d9d5" strokeWidth="2.5" />
        </g>
      ))}
    </>
  );
}

function HumanAgencyDrawing({ shadow, green }: { shadow: string; green: string }) {
  return (
    <>
      <ellipse cx="160" cy="153" rx="75" ry="8" fill="#4e9666" opacity=".09" />
      <g fill="none" stroke="#169548" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M161 24a62 62 0 0 1 56 36m-11-2 12 4 3-13M220 92a62 62 0 0 1-37 53m2-11-4 12 13 2M157 148a62 62 0 0 1-54-35m11 2-13-5-2 14M99 81a62 62 0 0 1 36-53m-2 11 5-13-13-1" />
      </g>
      <g filter={shadow}>
        <circle cx="160" cy="87" r="31" fill={green} stroke="#72c38d" />
        <path d="m146 87 10 10 19-21" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M140 69a23 23 0 0 1 29-8" fill="none" stroke="#d3f5dd" strokeWidth="2" strokeLinecap="round" opacity=".6" />
    </>
  );
}

export function InsightIllustration({ kind }: { kind: InsightIllustrationKind }) {
  const prefix = `user-insight-${kind}`;
  const shadow = `url(#${prefix}-shadow)`;
  const green = `url(#${prefix}-green)`;
  const paper = `url(#${prefix}-paper)`;
  const purple = `url(#${prefix}-purple)`;

  return (
    <svg viewBox="0 0 320 180" fill="none" aria-hidden="true">
      <defs>
        <filter id={`${prefix}-shadow`} x="-30%" y="-30%" width="160%" height="175%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor={kind === "clarification" ? "#6a8bb0" : kind === "transparency" ? "#8a70ad" : "#53745c"} floodOpacity=".18" />
        </filter>
        <linearGradient id={`${prefix}-green`} x1="85" y1="45" x2="212" y2="146" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a6e3b9" />
          <stop offset=".52" stopColor="#43bd72" />
          <stop offset="1" stopColor="#008c40" />
        </linearGradient>
        <linearGradient id={`${prefix}-paper`} x1="140" y1="35" x2="199" y2="157" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor={kind === "clarification" ? "#e2edf9" : kind === "transparency" ? "#eee6fa" : "#f3f8f4"} />
        </linearGradient>
        <linearGradient id={`${prefix}-purple`} x1="130" y1="29" x2="190" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c7b5e4" />
          <stop offset="1" stopColor="#9779bf" />
        </linearGradient>
      </defs>
      {kind === "context" && <ContextDrawing shadow={shadow} green={green} paper={paper} />}
      {kind === "clarification" && <ClarificationDrawing shadow={shadow} paper={paper} />}
      {kind === "transparency" && <TransparencyDrawing shadow={shadow} purple={purple} paper={paper} />}
      {kind === "trust" && <TrustDrawing shadow={shadow} green={green} paper={paper} />}
      {kind === "human-agency" && <HumanAgencyDrawing shadow={shadow} green={green} />}
    </svg>
  );
}
