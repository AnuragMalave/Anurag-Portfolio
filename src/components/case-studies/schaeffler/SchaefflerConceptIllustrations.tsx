type ConceptKind = "context" | "process" | "knowledge" | "compliance";

function ContextDrawing({ shadow }: { shadow: string }) {
  return (
    <>
      <rect x="66" y="82" width="508" height="318" rx="20" fill="#fff" opacity=".7" filter={shadow} />
      <g stroke="#9ebca7" strokeWidth="1" opacity=".65">
        <path d="M94 128h452M94 176h452M94 224h452M94 272h452M94 320h452M94 368h452" strokeDasharray="3 8" />
        <path d="M160 104v274M240 104v274M320 104v274M400 104v274M480 104v274" strokeDasharray="3 8" />
      </g>
      <g fill="none" stroke="#008c40" strokeLinecap="round" strokeLinejoin="round">
        <path d="M106 284c9-18 24-30 45-33l66-11 39-43c8-9 20-14 32-14h105c13 0 25 6 33 17l31 42 54 11c19 4 30 17 33 36v24H106v-29Z" strokeWidth="2.4" />
        <path d="m220 240 38-43m-38 43 56 11 54-67m0 0 68 67 57-9m-179 9-34 59m34-59 54 59m0-126v126m0-126 68 67-68 59m68-59 52 59" strokeWidth="1.15" opacity=".7" />
        <path d="M159 252h340M130 310h383M276 251h179" strokeWidth="1.2" opacity=".65" />
        <circle cx="196" cy="310" r="31" fill="#f8fcf9" strokeWidth="2.2" />
        <circle cx="196" cy="310" r="13" strokeWidth="1.5" />
        <circle cx="451" cy="310" r="31" fill="#f8fcf9" strokeWidth="2.2" />
        <circle cx="451" cy="310" r="13" strokeWidth="1.5" />
        <path d="M92 344h456M92 351h456M106 359v-16m428 16v-16" strokeWidth="1" opacity=".45" />
      </g>
      <g fill="#fff" stroke="#008c40" strokeWidth="1.5">
        <circle cx="100" cy="157" r="8" />
        <circle cx="528" cy="128" r="8" />
        <circle cx="539" cy="378" r="8" />
      </g>
      <g fill="none" stroke="#69a77c" strokeWidth="1.3" strokeDasharray="4 5">
        <path d="M108 162 171 238" />
        <path d="m520 133-77 90" />
        <path d="m531 374-46-44" />
      </g>
      <g fill="#008c40">
        <circle cx="171" cy="238" r="3.5" />
        <circle cx="443" cy="223" r="3.5" />
        <circle cx="485" cy="330" r="3.5" />
      </g>
    </>
  );
}

function ProcessDrawing({ shadow }: { shadow: string }) {
  return (
    <>
      <g transform="rotate(-7 197 184)" filter={shadow}>
        <rect x="90" y="82" width="210" height="250" rx="15" fill="#fff" />
        <rect x="116" y="109" width="66" height="9" rx="4.5" fill="#008c40" opacity=".58" />
        <path d="M116 145h151M116 166h130M116 187h146M116 208h113M116 229h135" stroke="#aebdb2" strokeWidth="6" strokeLinecap="round" opacity=".65" />
        <circle cx="126" cy="270" r="7" fill="none" stroke="#008c40" strokeWidth="1.7" />
        <path d="M146 270h111" stroke="#aebdb2" strokeWidth="6" strokeLinecap="round" opacity=".55" />
      </g>
      <g transform="rotate(6 425 162)" filter={shadow}>
        <rect x="315" y="75" width="218" height="174" rx="15" fill="#fff" />
        <rect x="337" y="98" width="85" height="8" rx="4" fill="#008c40" opacity=".5" />
        <rect x="337" y="122" width="174" height="102" rx="5" fill="none" stroke="#bfd5c4" />
        <path d="M337 148h174M337 174h174M337 200h174M395 122v102M453 122v102" stroke="#bfd5c4" strokeWidth="1.2" />
        <rect x="398" y="151" width="52" height="20" rx="3" fill="#dff0e4" />
      </g>
      <g filter={shadow}>
        <rect x="172" y="315" width="114" height="72" rx="11" fill="#fff" />
        <rect x="307" y="315" width="114" height="72" rx="11" fill="#fff" />
        <rect x="442" y="315" width="114" height="72" rx="11" fill="#fff" />
      </g>
      <g stroke="#008c40" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M194 339h67m-67 14h52m-52 13h58M329 339h67m-67 14h52m-52 13h58M464 339h67m-67 14h52m-52 13h58" opacity=".65" />
        <path d="M288 351h17m-5-5 5 5-5 5M423 351h17m-5-5 5 5-5 5" />
      </g>
      <path d="M274 271c22 4 37 14 44 30m118-43c-14 12-21 25-22 43" fill="none" stroke="#7ba98a" strokeWidth="1.5" strokeDasharray="5 6" />
      <g fill="#fff" stroke="#008c40" strokeWidth="1.5">
        <circle cx="320" cy="301" r="5" />
        <circle cx="414" cy="301" r="5" />
      </g>
    </>
  );
}

function KnowledgeDrawing({ shadow }: { shadow: string }) {
  return (
    <>
      <g stroke="#9b8eaf" strokeWidth="1.4" strokeDasharray="5 8" fill="none" opacity=".8">
        <path d="M139 126 264 187M429 109 354 181M141 324l123-68M473 343l-122-90" />
      </g>
      <g fill="#fff" stroke="#8d80a2" strokeWidth="1.5">
        <circle cx="143" cy="127" r="7" />
        <circle cx="428" cy="110" r="7" />
        <circle cx="141" cy="324" r="7" />
        <circle cx="474" cy="342" r="7" />
      </g>
      <g filter={shadow}>
        <rect x="72" y="87" width="198" height="150" rx="15" fill="#fff" transform="rotate(-5 171 162)" />
        <rect x="341" y="76" width="218" height="167" rx="15" fill="#fff" transform="rotate(5 450 160)" />
        <rect x="200" y="265" width="240" height="145" rx="15" fill="#fff" />
      </g>
      <g stroke="#8e9d92" strokeWidth="5" strokeLinecap="round" opacity=".7">
        <path d="M103 124h74M103 145h121M103 166h103M103 187h126" />
        <path d="M373 113h78M373 132h132" />
        <path d="M231 303h89M231 326h147M231 349h116" />
      </g>
      <g fill="none" stroke="#008c40" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M379 206v-52h116M389 190l24-22 22 16 23-39 24 21" />
        <path d="M355 314h47v47h-47zM364 337h29M379 323v29" />
        <circle cx="241" cy="379" r="7" />
        <circle cx="276" cy="379" r="7" />
        <circle cx="311" cy="379" r="7" />
      </g>
      <g fill="#fff" stroke="#008c40" strokeWidth="1.5">
        <circle cx="283" cy="222" r="8" />
        <circle cx="330" cy="222" r="8" />
      </g>
      <path d="M296 222h21" stroke="#9b8eaf" strokeWidth="1.5" strokeDasharray="3 6" />
    </>
  );
}

function ComplianceDrawing({ shadow }: { shadow: string }) {
  return (
    <>
      <g filter={shadow}>
        <rect x="92" y="65" width="257" height="345" rx="16" fill="#fff" />
        <rect x="309" y="276" width="243" height="129" rx="15" fill="#fff" />
      </g>
      <g stroke="#aeb9ae" strokeWidth="6" strokeLinecap="round" opacity=".7">
        <path d="M124 103h108M124 127h181M124 151h155" />
      </g>
      <g fill="none" stroke="#008c40" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="124" y="190" width="18" height="18" rx="3" />
        <path d="m128 199 4 4 7-9M157 199h144" />
        <rect x="124" y="232" width="18" height="18" rx="3" />
        <path d="m128 241 4 4 7-9M157 241h128" />
        <rect x="124" y="274" width="18" height="18" rx="3" />
        <path d="m128 283 4 4 7-9M157 283h137" />
        <rect x="124" y="316" width="18" height="18" rx="3" />
        <path d="M157 325h113" />
        <path d="m359 323-15 17 15 17m143-34 15 17-15 17" />
        <path d="M391 323h92M391 340h68M391 357h82" opacity=".65" />
      </g>
      <g fill="#f8fcf9" stroke="#008c40" strokeWidth="2" strokeLinejoin="round" filter={shadow}>
        <path d="m437 103 72 27v65c0 52-32 86-72 105-40-19-72-53-72-105v-65l72-27Z" />
      </g>
      <path d="m405 195 24 24 43-47" fill="none" stroke="#008c40" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M344 235h-29M521 234h27" stroke="#91b49b" strokeWidth="1.5" strokeDasharray="4 5" />
      <g fill="#fff" stroke="#008c40" strokeWidth="1.5">
        <circle cx="310" cy="235" r="5" />
        <circle cx="553" cy="234" r="5" />
      </g>
    </>
  );
}

export default function ConceptIllustration({ kind }: { kind: ConceptKind }) {
  const shadowId = `schaeffler-${kind}-shadow`;
  const gridId = `schaeffler-${kind}-grid`;
  const shadow = `url(#${shadowId})`;

  return (
    <svg
      viewBox="0 0 640 480"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={shadowId} x="-25%" y="-25%" width="150%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="11" floodColor="#245c39" floodOpacity=".1" />
        </filter>
        <pattern id={gridId} width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#84aa8e" opacity=".36" />
        </pattern>
      </defs>
      <rect x="22" y="22" width="596" height="436" fill={`url(#${gridId})`} opacity=".55" />
      {kind === "context" && <ContextDrawing shadow={shadow} />}
      {kind === "process" && <ProcessDrawing shadow={shadow} />}
      {kind === "knowledge" && <KnowledgeDrawing shadow={shadow} />}
      {kind === "compliance" && <ComplianceDrawing shadow={shadow} />}
    </svg>
  );
}
