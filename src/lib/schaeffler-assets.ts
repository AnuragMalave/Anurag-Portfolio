export const schaefflerProjectConfig = {
  // Set the actual shared Figma /proto/ link. Template file IDs are rejected.
  prototypeUrl: process.env.NEXT_PUBLIC_SCHAEFFLER_PROTOTYPE_URL?.trim() || null,
  // Prefer the full-screen modal; set false to use new-tab launch only.
  prototypeEmbedEnabled: process.env.NEXT_PUBLIC_SCHAEFFLER_PROTOTYPE_EMBED_ENABLED !== "false",
} as const;

export const schaefflerWorkflowPhases = {
  discovery: "Requirement Discovery",
  clarification: "Requirement Clarification",
  enrichment: "Requirement Enrichment",
  generation: "Code Generation & Evaluation",
} as const;

export type SchaefflerWorkflowPhase =
  (typeof schaefflerWorkflowPhases)[keyof typeof schaefflerWorkflowPhases];

export type SchaefflerScreenAsset = Readonly<{
  id: string;
  screenName: string;
  imagePath: `/projects/schaeffler/screens/${string}.png`;
  phase: SchaefflerWorkflowPhase;
  alt: string;
  order: number;
}>;

export const schaefflerScreens = [
  {
    id: "schaeffler-login",
    screenName: "Login",
    imagePath: "/projects/schaeffler/screens/01-login.png",
    phase: schaefflerWorkflowPhases.discovery,
    alt: "Schaeffler AI MBD login screen with a sign-in form.",
    order: 1,
  },
  {
    id: "schaeffler-dashboard",
    screenName: "Dashboard",
    imagePath: "/projects/schaeffler/screens/02-dashboard.png",
    phase: schaefflerWorkflowPhases.discovery,
    alt: "Dashboard showing model-based development project cards.",
    order: 2,
  },
  {
    id: "schaeffler-feature-overview-l3",
    screenName: "Feature Overview (L3)",
    imagePath: "/projects/schaeffler/screens/03-feature-overview-l3.png",
    phase: schaefflerWorkflowPhases.discovery,
    alt: "Feature overview with a table of subfeatures and their attributes.",
    order: 3,
  },
  {
    id: "schaeffler-feature-details",
    screenName: "Feature Details",
    imagePath: "/projects/schaeffler/screens/04-feature-details.png",
    phase: schaefflerWorkflowPhases.discovery,
    alt: "Feature details panel open beside the feature overview table.",
    order: 4,
  },
  {
    id: "schaeffler-requirement-selection-l4",
    screenName: "Requirement Selection (L4)",
    imagePath: "/projects/schaeffler/screens/05-requirement-selection-l4.png",
    phase: schaefflerWorkflowPhases.discovery,
    alt: "Requirement selection table with multiple requirements checked.",
    order: 5,
  },
  {
    id: "schaeffler-verify-selected-requirements",
    screenName: "Verify Selected Requirements",
    imagePath: "/projects/schaeffler/screens/06-verify-selected-requirements.png",
    phase: schaefflerWorkflowPhases.clarification,
    alt: "Verification dialog listing selected requirements before AI processing.",
    order: 6,
  },
  {
    id: "schaeffler-chat-assistant-initial",
    screenName: "Chat Assistant: Initial",
    imagePath: "/projects/schaeffler/screens/07-chat-assistant-initial.png",
    phase: schaefflerWorkflowPhases.clarification,
    alt: "Chat assistant beginning to analyze a submitted requirement.",
    order: 7,
  },
  {
    id: "schaeffler-chat-assistant-clarification",
    screenName: "Chat Assistant: Clarification",
    imagePath: "/projects/schaeffler/screens/08-chat-assistant-clarification.png",
    phase: schaefflerWorkflowPhases.clarification,
    alt: "Chat assistant displaying clarifying questions and suggested next steps.",
    order: 8,
  },
  {
    id: "schaeffler-hlr-analysis-initial",
    screenName: "HLR Analysis: Initial",
    imagePath: "/projects/schaeffler/screens/09-hlr-analysis-initial.png",
    phase: schaefflerWorkflowPhases.enrichment,
    alt: "High-level requirement analysis with structured findings and assumptions.",
    order: 9,
  },
  {
    id: "schaeffler-hlr-analysis-completed",
    screenName: "HLR Analysis: Completed",
    imagePath: "/projects/schaeffler/screens/10-hlr-analysis-completed.png",
    phase: schaefflerWorkflowPhases.enrichment,
    alt: "Completed requirement analysis with a confidence score and code output choices.",
    order: 10,
  },
  {
    id: "schaeffler-code-generation-plotting",
    screenName: "Code Generation: Plotting",
    imagePath: "/projects/schaeffler/screens/11-code-generation-plotting.png",
    phase: schaefflerWorkflowPhases.generation,
    alt: "Code generation screen showing plotting code produced from the analysis.",
    order: 11,
  },
  {
    id: "schaeffler-code-generation-matlab",
    screenName: "Code Generation: MATLAB",
    imagePath: "/projects/schaeffler/screens/12-code-generation-matlab.png",
    phase: schaefflerWorkflowPhases.generation,
    alt: "Generated MATLAB code with model evaluation scores below it.",
    order: 12,
  },
  {
    id: "schaeffler-model-confidence-robustness",
    screenName: "Model Confidence: Robustness",
    imagePath: "/projects/schaeffler/screens/13-model-confidence-robustness.png",
    phase: schaefflerWorkflowPhases.generation,
    alt: "Robustness evaluation panel open over the generated code.",
    order: 13,
  },
  {
    id: "schaeffler-ai-studio",
    screenName: "AI Studio",
    imagePath: "/projects/schaeffler/screens/14-ai-studio.png",
    phase: schaefflerWorkflowPhases.generation,
    alt: "AI Studio dialog showing confidence and evaluation metrics.",
    order: 14,
  },
] as const satisfies readonly SchaefflerScreenAsset[];
