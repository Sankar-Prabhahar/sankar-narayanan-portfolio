import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projects } from "@/config/projects";
import { PrintCvButton } from "@/components/PrintCvButton";

export const metadata: Metadata = {
  title: "Curriculum Vitae",
  description:
    "Curriculum Vitae of Sankara Narayanan — AI, computational physics, robotics, and practical engineering.",
  alternates: { canonical: "/cv" },
  openGraph: {
    title: `Curriculum Vitae — ${siteConfig.name}`,
    description:
      "Curriculum Vitae of Sankara Narayanan — AI, computational physics, robotics, and practical engineering.",
    url: "/cv",
  },
};

export default function CvPage() {
  return (
    <section className="bg-[#F2F1EB] py-12 sm:py-16">
      <div className="mx-auto max-w-[960px] px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4 print:hidden">
          <Link
            href="/"
            className="editorial-link font-mono text-[11px] tracking-[0.08em] text-[#5B5E58] hover:text-[#171A18]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>BACK TO PORTFOLIO</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/cv/sankara-narayanan-resume.pdf"
              download="Sankara_Narayanan_Resume.pdf"
              data-cursor="PDF"
              className="inline-flex items-center gap-2 border border-[#171A18]/25 bg-transparent px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-[#171A18] transition-colors hover:border-[#3155D9] hover:text-[#3155D9]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>DOWNLOAD PDF</span>
            </a>
            <PrintCvButton />
          </div>
        </div>

        <div className="border border-hairline bg-[#F2F1EB] p-6 shadow-[0_28px_60px_-28px_rgba(23,26,24,0.4)] sm:p-10 print:border-0 print:p-0 print:shadow-none">
          <header className="border-b border-hairline pb-6">
            <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.12em] text-[#777A73]">
              <span className="h-px w-8 bg-[#3155D9] print:hidden" aria-hidden="true" />
              CURRICULUM VITAE · {siteConfig.location.toUpperCase()}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.3rem,5vw,3.4rem)] leading-none text-[#171A18]">
              {siteConfig.name}
            </h1>
            <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-[#5B5E58]">
              {siteConfig.hero.supporting}
            </p>
          </header>

          {/* Research & Experience */}
          <div className="border-b border-hairline py-6">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#3155D9]">
              RESEARCH &amp; EXPERIENCE
            </h2>
            <div className="mt-4 space-y-5">
              {siteConfig.researchSection.experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[16px] font-semibold text-[#171A18]">
                      {exp.role} — {exp.organization}
                    </h3>
                    <span className="font-mono text-[11px] text-[#777A73]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#5B5E58]">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Systems */}
          <div className="border-b border-hairline py-6">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#3155D9]">
              SELECTED PROJECTS
            </h2>
            <div className="mt-4 space-y-4">
              {projects.map((p) => (
                <div key={p.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-[#171A18]">
                      {p.index}. {p.title}
                    </h3>
                    <span className="font-mono text-[11px] text-[#777A73]">
                      {p.categories.join(" · ")}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#5B5E58]">
                    {p.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="border-b border-hairline py-6">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#3155D9]">
              EDUCATION
            </h2>
            <div className="mt-4 space-y-4">
              {siteConfig.education.map((edu) => (
                <div key={edu.institution}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-[#171A18]">
                      {edu.institution}
                    </h3>
                    <span className="font-mono text-[11px] text-[#777A73]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#5B5E58]">
                    {edu.qualification}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Recognition */}
          <div className="border-b border-hairline py-6">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#3155D9]">
              LEADERSHIP &amp; RECOGNITION
            </h2>
            <div className="mt-4 space-y-4">
              {siteConfig.recognition.map((item) => (
                <div key={item.title}>
                  <h3 className="text-[15px] font-semibold text-[#171A18]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#5B5E58]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="border-b border-hairline py-6">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#3155D9]">
              TECHNICAL SKILLS
            </h2>
            <div className="mt-4 space-y-3">
              {siteConfig.skills.map((skill) => (
                <p key={skill.group}>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-[#171A18]">
                    {skill.group.toUpperCase()}
                  </span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-[#5B5E58]">
                    {skill.items}
                  </span>
                </p>
              ))}
            </div>
          </div>

          {/* Focus Areas */}
          <div className="pt-6">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#3155D9]">
              DISCIPLINES &amp; INTERESTS
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#5B5E58]">
              {siteConfig.aboutSection.interests.map((i) => i.title).join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
