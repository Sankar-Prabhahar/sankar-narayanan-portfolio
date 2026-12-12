import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Sankara Narayanan for research, thoughtful engineering, and projects connecting computation to the physical world.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact — ${siteConfig.name}`,
    description:
      "Connect with Sankara Narayanan for research, thoughtful engineering, and projects connecting computation to the physical world.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return <ContactSection />;
}
