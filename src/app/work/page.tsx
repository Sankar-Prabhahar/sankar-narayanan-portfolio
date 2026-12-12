import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { SelectedWorkSection } from "@/components/FeaturedProject";

export const metadata: Metadata = {
  title: `Selected Work — ${siteConfig.name}`,
  description:
    "Six projects across AI, computational physics, assistive hardware, NLP, graph algorithms, and open-source software.",
};

export default function WorkPage() {
  return <SelectedWorkSection />;
}
