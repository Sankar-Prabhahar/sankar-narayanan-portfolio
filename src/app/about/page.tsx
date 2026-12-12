import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { AboutSection } from "@/components/AboutSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Sankara Narayanan thinks across computational physics, physics-informed machine learning, robotics, quantum ML, and software engineering.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About — ${siteConfig.name}`,
    description:
      "How Sankara Narayanan thinks across computational physics, physics-informed machine learning, robotics, quantum ML, and software engineering.",
    url: "/about",
  },
};

export default function AboutPage() {
  return <AboutSection />;
}
