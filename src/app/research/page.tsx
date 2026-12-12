import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";

export const metadata: Metadata = {
  title: "Research & Experience",
  description:
    "Peer-reviewed PINN arterial stenosis research, IIT Madras quantum machine learning internship, ThinkNest leadership, and open-source models.",
  alternates: { canonical: "/research" },
  openGraph: {
    title: `Research & Experience — ${siteConfig.name}`,
    description:
      "Peer-reviewed PINN arterial stenosis research, IIT Madras quantum machine learning internship, ThinkNest leadership, and open-source models.",
    url: "/research",
  },
};

export default function ResearchPage() {
  return <ExperienceTimeline />;
}
