import type { Metadata } from "next";
import SchaefflerCaseStudy from "@/components/case-studies/schaeffler/SchaefflerCaseStudy";
import { profile } from "@/lib/profile";

export const metadata: Metadata = {
  title: `Schaeffler AI MBD — ${profile.name}`,
  description:
    "How I designed a way for Schaeffler engineers to question an incomplete requirement before generating MATLAB code.",
};

export default function SchaefflerCaseStudyPage() {
  return <SchaefflerCaseStudy />;
}
