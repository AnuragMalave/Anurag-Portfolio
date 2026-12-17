export type SchaefflerResultMetric = {
  id: string;
  value: string;
  unit?: string;
  title: string;
  description: string;
  icon: "timer" | "layers" | "workflow";
  status: "illustrative" | "design-scope" | "validated";
};

// The percentage figures are design placeholders, not measured project results.
// Replace the values and copy with supported measurements before publishing;
// use "validated" only when evidence for the actual project results is available.
export const schaefflerResultMetrics: readonly SchaefflerResultMetric[] = [
  {
    id: "modelling-time",
    value: "42%",
    title: "Target reduction in modelling time",
    description: "By automating requirement enrichment and initial code generation.",
    icon: "timer",
    status: "illustrative",
  },
  {
    id: "manual-rework",
    value: "37%",
    title: "Target reduction in manual rework",
    description: "By clarifying incomplete requirements before generation.",
    icon: "layers",
    status: "illustrative",
  },
  {
    id: "connected-workflow",
    value: "1",
    unit: "workflow",
    title: "From requirements to code",
    description: "Connecting requirement discovery, AI analysis, generation and evaluation.",
    icon: "workflow",
    status: "design-scope",
  },
];
