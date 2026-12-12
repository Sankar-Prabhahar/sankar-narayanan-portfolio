import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";

export const metadata: Metadata = {
  title: `Research & Experience — ${siteConfig.name}`,
  description:
    "Peer-reviewed PINN arterial stenosis research, IIT Madras quantum machine learning internship, ThinkNest leadership, and open-source models.",
};

export default function ResearchPage() {
  return <ExperienceTimeline />;
}
