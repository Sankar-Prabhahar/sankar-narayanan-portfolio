import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { AboutSection } from "@/components/AboutSection";

export const metadata: Metadata = {
  title: `About — ${siteConfig.name}`,
  description:
    "How Sankar Narayanan thinks across computational physics, physics-informed machine learning, robotics, quantum ML, and software engineering.",
};

export default function AboutPage() {
  return <AboutSection />;
}
