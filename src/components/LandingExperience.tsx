"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ArrowRight, ArrowDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projects } from "@/config/projects";
import {
  FieldUniverseCanvas,
  UniverseState,
} from "@/components/FieldUniverseCanvas";

gsap.registerPlugin(ScrollTrigger);

export function LandingExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const magneticRef = useRef<HTMLAnchorElement>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [fieldMode, setFieldMode] =
    useState<UniverseState["fieldMode"]>("contours");

  const universeStateRef = useRef<UniverseState>({
    scrollProgress: 0,
    scrollVelocity: 0,
    activeProjectIndex: 0,
    fieldMode: "contours",
  });

  const primaryProjects = projects.filter((p) => p.featuredTier === "primary");
  const activeProject = primaryProjects[activeProjectIndex] ?? primaryProjects[0];

  const handleProjectSelect = (idx: number) => {
    setActiveProjectIndex(idx);
    universeStateRef.current.activeProjectIndex = idx;
  };

  const handleModeChange = (mode: UniverseState["fieldMode"]) => {
    setFieldMode(mode);
    universeStateRef.current.fieldMode = mode;
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Sync scroll progress & velocity to Three.js universe state
    const st = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        universeStateRef.current.scrollProgress = self.progress;
        universeStateRef.current.scrollVelocity = self.getVelocity() / 1000;
      },
    });

    if (prefersReducedMotion) {
      return () => st.kill();
    }

    const ctx = gsap.context(() => {
      // Hero kinetic line-clip entrance
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .from("[data-hero-line]", {
          yPercent: 108,
          duration: 0.85,
          stagger: 0.1,
          clearProps: "transform",
        })
        .from(
          "[data-hero-fade]",
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.45"
        );

      // Chapter reveals on scroll
      gsap.utils.toArray<HTMLElement>("[data-chapter-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, rootRef);

    // Subtle magnetic micro-interaction on primary CTA
    const mag = magneticRef.current;
    let xTo: gsap.QuickToFunc | null = null;
    let yTo: gsap.QuickToFunc | null = null;
    const isFine = window.matchMedia("(pointer: fine)").matches;

    const onMagMove = (e: MouseEvent) => {
      if (!mag || !xTo || !yTo) return;
      const rect = mag.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      xTo(dx);
      yTo(dy);
    };
    const onMagLeave = () => {
      if (!xTo || !yTo) return;
      xTo(0);
      yTo(0);
    };

    if (mag && isFine) {
      xTo = gsap.quickTo(mag, "x", { duration: 0.3, ease: "power3.out" });
      yTo = gsap.quickTo(mag, "y", { duration: 0.3, ease: "power3.out" });
      mag.addEventListener("mousemove", onMagMove);
      mag.addEventListener("mouseleave", onMagLeave);
    }

    return () => {
      st.kill();
      ctx.revert();
      if (mag && isFine) {
        mag.removeEventListener("mousemove", onMagMove);
        mag.removeEventListener("mouseleave", onMagLeave);
      }
    };
  }, []);

  const directoryPortals = [
    {
      index: "01",
      label: "WORK ARCHIVE",
      title: "All six systems & field deployments",
      description:
        "KrishiMitra, PINN arterial stenosis, GenZ Translator, Divya Dristi, ML Route Optimizer, and EcoClean.",
      href: "/work",
    },
    {
      index: "02",
      label: "RESEARCH & EXPERIENCE",
      title: "Papers, lab work & technical roles",
      description:
        "First-author NSRI publication, IIT Madras quantum ML internship, ThinkNest leadership, and open-source models.",
      href: "/research",
    },
    {
      index: "03",
      label: "ABOUT & CONTACT",
      title: "Thinking across disciplines & collaboration",
      description:
        "How questions move between physics, ML, and physical hardware — plus direct ways to reach out.",
      href: "/about",
    },
  ];

  return (
    <div ref={rootRef} className="relative">
      {/* Persistent Full-Viewport Three.js Stage */}
      <FieldUniverseCanvas
        stateRef={universeStateRef}
        activeMode={fieldMode}
        onModeChange={handleModeChange}
      />

      {/* Foreground Editorial DOM Chapters */}
      <div className="relative z-10">
        {/* CHAPTER 01: HERO — WARM PAPER & OPEN 3D FIELD */}
        <section
          aria-labelledby="hero-heading"
          className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between border-b border-hairline bg-transparent"
        >
          {/* Subtle architectural registration marks */}
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto flex w-full max-w-[1360px] justify-between px-5 pt-6 font-mono text-[10px] text-[#777A73] sm:px-8 lg:px-12"
          >
            <span>+ 00.00 / FIELD</span>
            <span className="hidden sm:inline">
              {siteConfig.hero.instrumentMeta}
            </span>
            <span>+ 18.59°N</span>
          </div>

          <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-16">
            <div className="lg:col-span-7">
              <p
                data-hero-fade
                className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#777A73]"
              >
                {siteConfig.hero.eyebrow}
              </p>

              <h1
                id="hero-heading"
                className="mt-6 font-display text-[clamp(2.9rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.025em] text-[#171A18]"
              >
                <span className="block overflow-hidden pb-1.5">
                  <span data-hero-line className="block">
                    {siteConfig.hero.headlineLine1}
                  </span>
                </span>
                <span className="block overflow-hidden pb-1.5">
                  <span data-hero-line className="block italic text-[#3155D9]">
                    {siteConfig.hero.headlineLine2}
                  </span>
                </span>
              </h1>

              <div
                data-hero-fade
                className="mt-8 max-w-[44ch] border-l-2 border-[#3155D9] bg-[#F2F1EB]/88 p-4 backdrop-blur-[3px] sm:p-5"
              >
                <p className="text-[16px] leading-[1.7] text-[#171A18]/90 sm:text-[17px]">
                  {siteConfig.hero.supporting}
                </p>
              </div>

              <div
                data-hero-fade
                className="mt-9 flex flex-wrap items-center gap-5 sm:gap-7"
              >
                <Link
                  ref={magneticRef}
                  href={siteConfig.hero.primaryCta.href}
                  data-cursor="WORK"
                  className="inline-flex items-center gap-2.5 bg-[#171A18] px-6 py-3.5 text-[14px] font-medium text-[#F2F1EB] transition-colors hover:bg-[#3155D9]"
                >
                  <span>{siteConfig.hero.primaryCta.label}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href={siteConfig.hero.secondaryCta.href}
                  data-cursor="CONTACT"
                  className="editorial-link py-2 text-[14px] font-medium text-[#171A18] transition-colors hover:text-[#3155D9]"
                >
                  {siteConfig.hero.secondaryCta.label}
                </Link>
              </div>
            </div>

            {/* Open negative space on right for the Three.js parametric flow field */}
            <div
              data-hero-fade
              className="hidden items-end justify-end lg:col-span-5 lg:flex"
            >
              <div className="border border-hairline bg-[#F2F1EB]/80 px-4 py-3 backdrop-blur-xs">
                <div className="font-mono text-[10px] tracking-[0.1em] text-[#777A73]">
                  INTERACTIVE FIELD INSTRUMENT
                </div>
                <div className="mt-1 font-mono text-[11px] text-[#171A18]">
                  Move pointer to deflect streamlines · Scroll to enter channel
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-5 pb-16 font-mono text-[10px] tracking-[0.1em] text-[#777A73] sm:px-8 lg:px-12 lg:pb-6">
            <span className="inline-flex items-center gap-2">
              <ArrowDown className="h-3 w-3 text-[#3155D9]" aria-hidden="true" />
              <span>SCROLL TO TRAVERSE FIELD</span>
            </span>
            <span>01 / 04</span>
          </div>
        </section>

        {/* CHAPTER 02: THE EQUATION & FIELD-REPORTED FIGURES (DARK INSTRUMENT) */}
        <section
          aria-labelledby="chapter-equation-heading"
          className="border-b border-[#F2F1EB]/12 bg-[#111918]/78 py-20 text-[#F2F1EB] backdrop-blur-[1px] sm:py-28 lg:py-32"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div
              data-chapter-reveal
              className="grid grid-cols-1 gap-8 border-b border-[#F2F1EB]/14 pb-12 lg:grid-cols-12 lg:items-end"
            >
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#D96C4C]">
                  02 / EQUATION TO REALITY
                </p>
                <h2
                  id="chapter-equation-heading"
                  className="mt-3 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.02em] text-[#F2F1EB]"
                >
                  Ideas tested against{" "}
                  <span className="italic text-[#4B72FF]">
                    physical constraints.
                  </span>
                </h2>
              </div>

              <div className="lg:col-span-5">
                <p className="text-[15px] leading-[1.7] text-[#F2F1EB]/75">
                  Project-reported milestones across open-source language models,
                  farm deployments, peer-reviewed physics-informed ML, and
                  assistive hardware prototypes.
                </p>
                <Link
                  href="/research"
                  data-cursor="RESEARCH"
                  className="editorial-link mt-5 font-mono text-[11px] tracking-[0.1em] text-[#F2F1EB] transition-colors hover:text-[#D96C4C]"
                >
                  <span>READ RESEARCH &amp; EXPERIENCE</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div
              data-chapter-reveal
              className="mt-10 grid grid-cols-2 divide-y divide-[#F2F1EB]/12 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0"
            >
              {siteConfig.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`py-6 ${idx > 0 ? "lg:pl-7" : ""} ${
                    idx < siteConfig.metrics.length - 1 ? "lg:pr-7" : ""
                  } ${idx % 2 === 1 ? "pl-4 sm:pl-0" : "pr-4 sm:pr-0"}`}
                >
                  <div className="font-display text-[42px] leading-none tabular-nums tracking-[-0.02em] text-[#F2F1EB] sm:text-[48px]">
                    {metric.value}
                  </div>
                  <div className="mt-2.5 text-[14px] font-medium text-[#F2F1EB]">
                    {metric.label}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#F2F1EB]/55">
                    {metric.context}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 03: SELECTED SYSTEMS LEDGER + LIVE 3D SIGNATURE */}
        <section
          aria-labelledby="home-index-heading"
          className="border-b border-hairline bg-[#F2F1EB]/64 py-20 backdrop-blur-[1px] sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div
              data-chapter-reveal
              className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.12em] text-[#777A73]">
                  03 / SELECTED SYSTEMS PREVIEW
                </p>
                <h2
                  id="home-index-heading"
                  className="mt-2.5 font-display text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.06] tracking-[-0.02em] text-[#171A18]"
                >
                  Three flagship works, six in total.
                </h2>
              </div>

              <Link
                href="/work"
                data-cursor="VIEW ALL"
                className="editorial-link font-mono text-[12px] tracking-[0.08em] text-[#171A18] transition-colors hover:text-[#3155D9]"
              >
                <span>VIEW ALL 6 WORKS</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 pt-8 lg:grid-cols-12 lg:gap-12">
              {/* Interactive Ledger Rows (hover morphs 3D topology in background!) */}
              <div
                data-chapter-reveal
                className="divide-y divide-[#171A18]/12 border-b border-hairline lg:col-span-7"
              >
                {primaryProjects.map((project, idx) => {
                  const isSelected = activeProjectIndex === idx;
                  return (
                    <Link
                      key={project.slug}
                      href={`/work/${project.slug}`}
                      data-cursor="OPEN"
                      onMouseEnter={() => handleProjectSelect(idx)}
                      onFocus={() => handleProjectSelect(idx)}
                      className="group grid grid-cols-12 items-baseline gap-3 py-6 transition-colors"
                    >
                      <span
                        className={`col-span-2 font-mono text-[12px] sm:col-span-1 ${
                          isSelected ? "text-[#3155D9]" : "text-[#777A73]"
                        }`}
                      >
                        {project.index}
                      </span>

                      <div className="col-span-8 sm:col-span-9">
                        <h3
                          className={`font-display text-[28px] leading-[1.1] transition-colors sm:text-[34px] ${
                            isSelected
                              ? "text-[#3155D9]"
                              : "text-[#171A18] group-hover:text-[#3155D9]"
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p className="mt-1.5 font-mono text-[11px] tracking-[0.04em] text-[#777A73]">
                          {project.categories.join(" · ")}
                        </p>
                      </div>

                      <span className="col-span-2 flex justify-end text-[#777A73] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#3155D9]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* Synchronized Reading Plate */}
              <div data-chapter-reveal className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between border border-hairline bg-[#EAE8E0]/90 p-6 backdrop-blur-xs sm:p-8">
                  <div>
                    <div className="flex items-center justify-between border-b border-hairline pb-3 font-mono text-[10px] tracking-[0.1em] text-[#777A73]">
                      <span>PLATE {activeProject.index}</span>
                      <span>{activeProject.role.toUpperCase()}</span>
                    </div>

                    <p className="mt-5 font-display text-[24px] italic leading-[1.28] text-[#171A18]">
                      “{activeProject.headline}”
                    </p>

                    <p className="mt-4 text-[14px] leading-[1.7] text-[#5B5E58]">
                      {activeProject.summary}
                    </p>

                    <ul className="mt-5 space-y-1.5 border-t border-hairline pt-4">
                      {activeProject.highlights.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] text-[#171A18]"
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

                  <div className="mt-7 flex items-center justify-between border-t border-hairline pt-4">
                    <Link
                      href={`/work/${activeProject.slug}`}
                      data-cursor="READ"
                      className="inline-flex items-center gap-2 bg-[#171A18] px-4 py-2 text-[13px] font-medium text-[#F2F1EB] transition-colors hover:bg-[#3155D9]"
                    >
                      <span>Read case study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <span className="font-mono text-[11px] text-[#777A73]">
                      {primaryProjects[0].index} —{" "}
                      {primaryProjects[primaryProjects.length - 1].index}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 04: DEDICATED PAGE PORTALS */}
        <section
          aria-label="Explore portfolio sections"
          className="bg-[#F2F1EB]/88 py-16 backdrop-blur-[1px] sm:py-20"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div
              data-chapter-reveal
              className="grid grid-cols-1 divide-y divide-[#171A18]/12 border border-hairline bg-[#EAE8E0]/60 lg:grid-cols-3 lg:divide-x lg:divide-y-0"
            >
              {directoryPortals.map((portal) => (
                <Link
                  key={portal.href}
                  href={portal.href}
                  data-cursor="OPEN"
                  className="group flex flex-col justify-between p-6 transition-colors hover:bg-[#EAE8E0] sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[#777A73]">
                      <span>
                        {portal.index} / {portal.label}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#3155D9]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 font-display text-[26px] leading-[1.14] text-[#171A18] transition-colors group-hover:text-[#3155D9]">
                      {portal.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5B5E58]">
                      {portal.description}
                    </p>
                  </div>

                  <span className="mt-6 font-mono text-[11px] tracking-[0.08em] text-[#3155D9]">
                    ENTER SECTION →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
