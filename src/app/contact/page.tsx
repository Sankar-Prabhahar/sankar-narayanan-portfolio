import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.name}`,
  description:
    "Connect with Sankar Narayanan for research, thoughtful engineering, and projects connecting computation to the physical world.",
};

export default function ContactPage() {
  return <ContactSection />;
}
