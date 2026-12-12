import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { SelectedWorkSection } from "@/components/FeaturedProject";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Eight projects across AI, computational physics, assistive hardware, NLP, graph algorithms, LLM runtimes, and open-source software.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: `Selected Work — ${siteConfig.name}`,
    description:
      "Eight projects across AI, computational physics, assistive hardware, NLP, graph algorithms, LLM runtimes, and open-source software.",
    url: "/work",
  },
};

export default function WorkPage() {
  return <SelectedWorkSection />;
}
