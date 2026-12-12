"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import { ProjectItem, getAdjacentProjects, projects } from "@/config/projects";
import { ProjectMedia } from "@/components/ProjectMedia";

gsap.registerPlugin(ScrollTrigger);

function isRenderableExternalLink(link: ProjectItem["externalLinks"][number]) {
  return (
    !link.isPlaceholder &&
    !link.href.includes("YOUR_") &&
    !link.href.includes("example.com")
  );
}

export function ProjectCaseStudy({ project }: { project: ProjectItem }) {
  const { prev, next } = getAdjacentProjects(project.slug);
  const externalLinks = project.externalLinks.filter(isRenderableExternalLink);
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !articleRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-cs-line]", {
        yPercent: 105,
        duration: 0.75,
        clearProps: "transform",
      })
        .from(
          "[data-cs-fade]",
          {
            y: 14,
            opacity: 0,
            duration: 0.6,
            stagger: 0.07,
            clearProps: "transform,opacity",
          },
          "-=0.45"
        )
        .from(
          "[data-cs-spec]",
          {
            y: 10,
            opacity: 0,
            duration: 0.45,
            stagger: 0.05,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        );

      gsap.utils.toArray<HTMLElement>("[data-cs-section]").forEach((el) => {
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.68,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, articleRef);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <article ref={articleRef} className="bg-[#F2F1EB]">
      {/* Breadcrumb / Top bar */}
      <div className="border-b border-hairline bg-[#EAE8E0]/50">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
          <Link
            href="/work"
            data-cursor="BACK"
            className="editorial-link font-mono text-[11px] tracking-[0.08em] text-[#5B5E58] transition-colors hover:text-[#171A18]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>BACK TO SELECTED WORK</span>
          </Link>
          <span className="font-mono text-[11px] text-[#777A73]">
            CASE STUDY {project.index} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Case Study Header */}
      <header className="relative overflow-hidden border-b border-hairline py-14 sm:py-18 lg:py-24">
        <span
          aria-hidden="true"
          className="ghost-outline pointer-events-none absolute right-2 top-2 hidden select-none font-display text-[13rem] leading-none lg:block"
        >
          {project.index}
        </span>
        <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <div
                data-cs-fade
                className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.08em] text-[#777A73]"
              >
                <span className="text-[#171A18]">{project.index}</span>
                <span>/</span>
                <span>{project.categories.join(" · ").toUpperCase()}</span>
              </div>

              <h1 className="mt-4 overflow-hidden pb-1 font-display text-[clamp(2.8rem,5.4vw,5.2rem)] leading-[1.02] tracking-[-0.02em] text-[#171A18]">
                <span data-cs-line className="block">
                  {project.title}
                </span>
              </h1>

              <p
                data-cs-fade
                className="mt-6 font-display text-[25px] italic leading-[1.28] text-[#3155D9] sm:text-[31px]"
              >
                “{project.headline}”
              </p>

              <p
                data-cs-fade
                className="mt-6 max-w-[56ch] text-[16px] leading-[1.7] text-[#5B5E58] sm:text-[17px]"
              >
                {project.summary}
              </p>

              {externalLinks.length > 0 && (
                <div data-cs-fade className="mt-8 flex flex-wrap gap-3">
                  {externalLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      data-cursor="OPEN"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#171A18] bg-[#171A18] px-4 py-2.5 text-[13px] font-medium text-[#F2F1EB] transition-colors hover:border-[#3155D9] hover:bg-[#3155D9]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Specification Panel */}
            <aside aria-label="Project specifications" className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <div className="border border-hairline bg-[#EAE8E0]/80 p-5 shadow-[0_24px_50px_-26px_rgba(23,26,24,0.45)] backdrop-blur-sm sm:p-6">
                <div className="border-b border-hairline pb-3 font-mono text-[11px] tracking-[0.1em] text-[#777A73]">
                  SPECIFICATION SHEET
                </div>
                <dl className="mt-3 divide-y divide-[#171A18]/10">
                  {project.specs.map((spec) => (
                    <div key={spec.label} data-cs-spec className="py-3">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#777A73]">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 text-[14px] font-medium text-[#171A18]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* Media & Interactive / Diagrammatic Section */}
      <section
        data-cs-section
        aria-label="Visual documentation and architecture"
        className="border-b border-hairline py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-[0.1em] text-[#777A73]">
              VISUAL DOCUMENTATION &amp; ARCHITECTURE
            </span>
            <span className="font-mono text-[11px] text-[#777A73]">
              {project.shortTitle.toUpperCase()}
            </span>
          </div>

          <ProjectMedia project={project} mode="case-study" />

          {project.video && (
            <figure className="mt-8">
              <div className="relative aspect-video w-full overflow-hidden border border-[#171A18]/18 bg-[#111918]">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${project.video.youtubeId}?rel=0`}
                  title={project.video.title}
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <figcaption className="mt-2.5 text-[12px] leading-relaxed text-[#777A73]">
                {project.video.title} — EcoClean showcase video.
              </figcaption>
            </figure>
          )}

          {project.disclaimer && (
            <p className="mt-6 border-l-2 border-[#D96C4C] pl-3.5 font-mono text-[11px] leading-relaxed text-[#5B5E58]">
              {project.disclaimer}
            </p>
          )}
        </div>
      </section>

      {/* Editorial Narrative Sections */}
      <section
        aria-label="Case study narrative"
        className="border-b border-hairline py-12 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="divide-y divide-[#171A18]/12 border-t border-hairline">
            {project.caseStudySections.map((sec) => (
              <div
                key={sec.number}
                data-cs-section
                className="grid grid-cols-1 gap-5 py-8 sm:py-10 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-4">
                  <span className="font-display text-[44px] italic leading-[0.9] text-[#3155D9]/35">
                    {sec.number}
                  </span>
                  <h2 className="mt-2 font-display text-[32px] leading-[1.12] text-[#171A18]">
                    {sec.title}
                  </h2>
                </div>

                <div className="space-y-4 lg:col-span-8">
                  {sec.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="max-w-[62ch] text-[16px] leading-[1.75] text-[#5B5E58]"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.bullets && (
                    <ul className="mt-4 space-y-2.5 border-t border-hairline pt-4">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#171A18]"
                        >
                          <span
                            className="mt-2.5 h-1 w-1 shrink-0 bg-[#D96C4C]"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next / Previous Case Study Navigation */}
      <nav aria-label="Adjacent case studies" className="bg-[#EAE8E0]/45">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 divide-y divide-[#171A18]/12 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <Link
            href={`/work/${prev.slug}`}
            data-cursor="PREV"
            className="group flex flex-col justify-between px-5 py-10 transition-colors duration-300 hover:bg-[#171A18] sm:px-8 lg:px-12"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#777A73] transition-colors duration-300 group-hover:text-[#F2F1EB]/55">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1 group-hover:text-[#E08A6D]" />
              <span>PREVIOUS · {prev.index}</span>
            </span>
            <span className="mt-3 font-display text-[30px] text-[#171A18] transition-colors duration-300 group-hover:text-[#F2F1EB]">
              {prev.title}
            </span>
          </Link>

          <Link
            href={`/work/${next.slug}`}
            data-cursor="NEXT"
            className="group flex flex-col items-start justify-between px-5 py-10 text-left transition-colors duration-300 hover:bg-[#171A18] sm:items-end sm:px-8 sm:text-right lg:px-12"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-[#777A73] transition-colors duration-300 group-hover:text-[#F2F1EB]/55">
              <span>NEXT · {next.index}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 group-hover:text-[#E08A6D]" />
            </span>
            <span className="mt-3 font-display text-[30px] text-[#171A18] transition-colors duration-300 group-hover:text-[#F2F1EB]">
              {next.title}
            </span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
