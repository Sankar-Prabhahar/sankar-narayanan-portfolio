"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ProjectItem, projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { ProjectMedia } from "@/components/ProjectMedia";

gsap.registerPlugin(ScrollTrigger);

type FilterKey = "all" | "ai-ml" | "physics-algo" | "hardware-field" | "open-source";

const FILTERS: { key: FilterKey; label: string; slugs: string[] }[] = [
  {
    key: "all",
    label: "All (08)",
    slugs: [
      "krishimitra",
      "pinn-research",
      "genz-translator",
      "divya-dristi",
      "route-optimizer",
      "ecoclean",
      "qwen-in-c",
      "physlab",
    ],
  },
  {
    key: "ai-ml",
    label: "AI & ML",
    slugs: ["krishimitra", "pinn-research", "genz-translator", "divya-dristi", "route-optimizer", "physlab"],
  },
  {
    key: "physics-algo",
    label: "Physics & Algorithms",
    slugs: ["pinn-research", "route-optimizer", "physlab"],
  },
  {
    key: "hardware-field",
    label: "Hardware & Field",
    slugs: ["krishimitra", "divya-dristi"],
  },
  {
    key: "open-source",
    label: "Open Source",
    slugs: ["genz-translator", "ecoclean", "qwen-in-c", "physlab"],
  },
];

function PrimaryProjectFeature({
  project,
  reversed,
}: {
  project: ProjectItem;
  reversed: boolean;
}) {
  return (
    <article
      data-project-reveal
      className="relative border-t border-hairline py-14 sm:py-18 lg:py-24"
    >
      <span
        aria-hidden="true"
        className="ghost-outline pointer-events-none absolute right-0 top-4 hidden select-none font-display text-[10rem] leading-none lg:block"
      >
        {project.index}
      </span>
      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Editorial narrative column */}
        <div
          className={`flex flex-col justify-between lg:col-span-5 ${
            reversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.08em] text-[#777A73]">
              <span className="text-[#171A18]">{project.index}</span>
              <span>/</span>
              <span>{project.categories.join(" · ").toUpperCase()}</span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(2.2rem,3.8vw,3.6rem)] leading-[1.05] tracking-[-0.015em] text-[#171A18]">
              {project.title}
            </h2>

            <p className="mt-5 font-display text-[24px] italic leading-[1.3] text-[#3155D9] sm:text-[27px]">
              “{project.headline}”
            </p>

            <p className="mt-5 text-[15px] leading-[1.7] text-[#5B5E58]">
              {project.summary}
            </p>

            <ul className="mt-6 space-y-2 border-t border-hairline pt-5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] leading-snug text-[#171A18]"
                >
                  <span
                    className="mt-2 h-1 w-1 shrink-0 bg-[#D96C4C]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href={`/work/${project.slug}`}
              data-cursor="READ"
              className="inline-flex items-center gap-2 border border-[#171A18] bg-[#171A18] px-4 py-2.5 text-[13px] font-medium text-[#F2F1EB] transition-colors hover:border-[#3155D9] hover:bg-[#3155D9]"
            >
              <span>Read case study</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <span className="font-mono text-[11px] text-[#777A73]">
              {project.role}
            </span>
          </div>
        </div>

        {/* Media & bespoke visual column */}
        <div
          className={`lg:col-span-7 ${
            reversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="shadow-[0_28px_60px_-28px_rgba(23,26,24,0.4)]">
            <ProjectMedia project={project} mode="summary" />
          </div>
        </div>
      </div>
    </article>
  );
}

function SecondaryProjectRow({ project }: { project: ProjectItem }) {
  return (
    <article
      data-project-reveal
      className="group flex flex-col justify-between border border-hairline bg-[#F2F1EB] p-6 shadow-[0_16px_40px_-24px_rgba(23,26,24,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#171A18]/45 hover:shadow-[0_28px_56px_-24px_rgba(23,26,24,0.45)] sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#777A73]">
          <span className="text-[#171A18]">{project.index}</span>
          <span>{project.categories[0].toUpperCase()}</span>
        </div>

        <h2 className="mt-4 font-display text-[30px] leading-[1.1] tracking-[-0.015em] text-[#171A18] transition-colors group-hover:text-[#3155D9]">
          {project.title}
        </h2>

        <p className="mt-3 font-display text-[18px] italic leading-[1.35] text-[#3155D9]">
          “{project.headline}”
        </p>

        <p className="mt-3 text-[14px] leading-[1.65] text-[#5B5E58]">
          {project.summary}
        </p>

        <div className="mt-5">
          <ProjectMedia project={project} mode="summary" />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
        <Link
          href={`/work/${project.slug}`}
          data-cursor="OPEN"
          className="editorial-link text-[13px] font-medium text-[#171A18] transition-colors hover:text-[#3155D9]"
        >
          <span>Open case study</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <span className="font-mono text-[11px] text-[#777A73]">
          {project.categories.slice(1).join(" · ")}
        </span>
      </div>
    </article>
  );
}

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<FilterKey>("all");

  const activeFilter = FILTERS.find((f) => f.key === filter) ?? FILTERS[0];
  const filteredProjects = projects.filter((p) =>
    activeFilter.slugs.includes(p.slug)
  );
  const primaryProjects = filteredProjects.filter(
    (p) => p.featuredTier === "primary"
  );
  const secondaryProjects = filteredProjects.filter(
    (p) => p.featuredTier === "secondary"
  );
  const secondaryRange =
    secondaryProjects.length > 1
      ? `${secondaryProjects[0].index} — ${secondaryProjects[secondaryProjects.length - 1].index}`
      : (secondaryProjects[0]?.index ?? "");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-work-line]", {
        yPercent: 105,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-project-reveal]");
      items.forEach((el, idx) => {
        gsap.fromTo(
          el,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.58,
            delay: Math.min(idx * 0.05, 0.15),
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F2F1EB] py-16 sm:py-20 lg:py-28"
      aria-labelledby="selected-work-heading"
    >
      <span
        aria-hidden="true"
        className="ghost-outline pointer-events-none absolute -top-6 right-2 hidden select-none font-display text-[13rem] italic leading-none lg:block"
      >
        work
      </span>
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Page header */}
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.12em] text-[#777A73]">
              <span className="h-px w-8 bg-[#3155D9]" aria-hidden="true" />
              {siteConfig.workSection.eyebrow}
            </p>
            <h1
              id="selected-work-heading"
              className="mt-4 overflow-hidden pb-1 font-display text-[clamp(2.8rem,5.2vw,4.9rem)] leading-[1.02] tracking-[-0.02em] text-[#171A18]"
            >
              <span data-work-line className="block">
                {siteConfig.workSection.heading}
              </span>
            </h1>
          </div>
          <div className="lg:col-span-6">
            <p className="max-w-[48ch] text-[16px] leading-[1.68] text-[#5B5E58]">
              {siteConfig.workSection.intro}
            </p>
          </div>
        </div>

        {/* Interactive Discipline Filter */}
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="mb-6 flex flex-wrap items-center gap-2 border-t border-hairline pt-6"
        >
          {FILTERS.map((f) => {
            const active = f.key === filter;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.key)}
                className={`border px-3.5 py-2 font-mono text-[11px] tracking-[0.06em] transition-all duration-300 ${
                  active
                    ? "border-[#171A18] bg-[#171A18] text-[#F2F1EB] shadow-[0_12px_28px_-12px_rgba(23,26,24,0.6)]"
                    : "border-[#171A18]/18 bg-transparent text-[#5B5E58] hover:-translate-y-px hover:border-[#3155D9] hover:text-[#3155D9]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Primary featured projects: alternating asymmetric editorial spreads */}
        {primaryProjects.length > 0 && (
          <div>
            {primaryProjects.map((project, idx) => (
              <PrimaryProjectFeature
                key={project.slug}
                project={project}
                reversed={idx % 2 === 1}
              />
            ))}
          </div>
        )}

        {/* Secondary projects: editorial grid */}
        {secondaryProjects.length > 0 && (
          <div className="border-t border-hairline pt-12 sm:pt-16">
            <div className="mb-8 flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.12em] text-[#777A73]">
                FIELD HARDWARE, ALGORITHMS &amp; OPEN SOFTWARE
              </span>
              <span className="font-mono text-[11px] text-[#777A73]">
                {secondaryRange}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {secondaryProjects.map((project) => (
                <SecondaryProjectRow key={project.slug} project={project} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
