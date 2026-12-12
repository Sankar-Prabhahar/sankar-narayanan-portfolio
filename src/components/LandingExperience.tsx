"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ArrowRight, ArrowDown } from "lucide-react";
import dynamic from "next/dynamic";
import { siteConfig } from "@/config/site";
import { projects } from "@/config/projects";
import type { UniverseState } from "@/components/FieldUniverseCanvas";

gsap.registerPlugin(ScrollTrigger);

// Three.js (~580KB chunk) must not block the hero text paint / hydration.
// Load it client-only after first paint, over the same blueprint-grid
// backdrop the canvas itself falls back to under reduced motion.
const FieldUniverseCanvas = dynamic(
  () =>
    import("@/components/FieldUniverseCanvas").then((m) => m.FieldUniverseCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F2F1EB]"
      >
        <div className="bg-instrument-grid h-full w-full opacity-55" />
      </div>
    ),
  }
);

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

      // Metric numerals count up when the equation chapter enters
      gsap.utils.toArray<HTMLElement>("[data-metric-value]").forEach((el) => {
        const match = (el.getAttribute("data-metric-value") ?? "").match(
          /^(\d+)(.*)$/
        );
        if (!match) return;
        const end = parseInt(match[1], 10);
        const suffix = match[2] ?? "";
        const obj = { v: 0 };
        gsap.fromTo(
          obj,
          { v: 0 },
          {
            v: end,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.v)}${suffix}`;
            },
          }
        );
      });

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

  const disciplines = [
    "Computational Physics",
    "Physics-Informed ML",
    "Quantum Machine Learning",
    "Robotics & Embedded Systems",
    "CFD & Flow Fields",
    "Open-Source AI",
    "Graph Algorithms",
    "Field Prototyping",
  ];

  const directoryPortals = [
    {
      index: "01",
      label: "WORK ARCHIVE",
      title: "All eight systems & field deployments",
      description:
        "KrishiMitra, PINN arterial stenosis, GenZ Translator, Divya Dristi, ML Route Optimizer, EcoClean, Qwen-in-C, and PhysLab.",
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

      {/* Cinematic dressing over the canvas, under the editorial DOM */}
      <div
        aria-hidden="true"
        className="home-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.05] mix-blend-multiply print:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(23,26,24,0.10)_100%)] print:hidden"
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
            <span>+ 20.27°N</span>
          </div>

          <div className="mx-auto w-full max-w-[1360px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
            <div data-hero-fade className="flex items-center gap-3 sm:gap-4">
              <span className="h-px w-6 shrink-0 bg-[#3155D9] sm:w-10" aria-hidden="true" />
              <p className="whitespace-nowrap font-mono text-[10px] font-medium tracking-[0.14em] text-[#5B5E58] sm:text-[11px] sm:tracking-[0.16em]">
                {siteConfig.hero.eyebrow}
              </p>
              <span className="hidden h-px flex-1 bg-[#171A18]/15 sm:block" aria-hidden="true" />
              <span className="hidden shrink-0 font-mono text-[10px] tracking-[0.14em] text-[#5B5E58] sm:inline">
                {siteConfig.name.toUpperCase()}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-8 font-display text-[clamp(2.75rem,6.4vw,6.9rem)] leading-[0.96] tracking-[-0.025em] text-[#171A18] lg:mt-10"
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

            <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-6">
                <div
                  data-hero-fade
                  className="max-w-[52ch] border border-[#171A18]/12 border-l-2 border-l-[#3155D9] bg-[#F2F1EB]/85 p-5 shadow-[0_24px_60px_-24px_rgba(23,26,24,0.35)] backdrop-blur-md sm:p-6"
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
                    className="group inline-flex items-center gap-2.5 bg-[#171A18] px-7 py-4 text-[14px] font-medium text-[#F2F1EB] shadow-[0_18px_40px_-16px_rgba(23,26,24,0.55)] transition-colors hover:bg-[#3155D9]"
                  >
                    <span>{siteConfig.hero.primaryCta.label}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href={siteConfig.hero.secondaryCta.href}
                    data-cursor="CONTACT"
                    className="editorial-link py-2 text-[14px] font-medium text-[#171A18] transition-colors hover:text-[#3155D9]"
                  >
                    {siteConfig.hero.secondaryCta.label}
                  </Link>
                </div>

                <p
                  data-hero-fade
                  className="mt-9 border-t border-[#171A18]/12 pt-4 font-mono text-[10px] font-medium leading-relaxed tracking-[0.12em] text-[#5B5E58]"
                >
                  PEER-REVIEWED NSRI RESEARCH · IIT MADRAS · 15K+ OPEN-SOURCE
                  DOWNLOADS
                </p>
              </div>

              {/* Open negative space on right for the Three.js parametric flow field */}
              <div className="hidden lg:col-span-6 lg:block" aria-hidden="true" />
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1360px] items-end justify-between px-5 pb-10 font-mono text-[10px] tracking-[0.1em] text-[#777A73] sm:px-8 lg:px-12 lg:pb-8">
            <span className="inline-flex items-center gap-3">
              <span className="relative flex h-8 w-px overflow-hidden bg-[#171A18]/15" aria-hidden="true">
                <span className="home-scroll-cue absolute inset-0 bg-[#3155D9]" />
              </span>
              <ArrowDown className="h-3 w-3 text-[#3155D9]" aria-hidden="true" />
              <span>SCROLL TO TRAVERSE FIELD</span>
            </span>
            <span>01 / 04</span>
          </div>
        </section>

        {/* Disciplines marquee — editorial ticker between hero and metrics */}
        <div
          className="home-marquee relative overflow-hidden border-b border-hairline bg-[#F2F1EB]/72 py-4"
          aria-label={`Disciplines: ${disciplines.join(", ")}`}
        >
          <div className="home-marquee-track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-baseline"
              >
                {disciplines.map((d, i) => (
                  <span key={`${copy}-${d}`} className="flex items-baseline">
                    <span
                      className={
                        i % 2 === 0
                          ? "font-display text-[22px] italic leading-none text-[#171A18]"
                          : "font-mono text-[11px] uppercase tracking-[0.18em] text-[#5B5E58]"
                      }
                    >
                      {d}
                    </span>
                    <span className="mx-6 font-mono text-[12px] text-[#D96C4C]" aria-hidden="true">
                      ·
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* CHAPTER 02: THE EQUATION & FIELD-REPORTED FIGURES (DARK INSTRUMENT) */}
        <section
          aria-labelledby="chapter-equation-heading"
          className="relative overflow-hidden border-b border-[#F2F1EB]/12 bg-[#111918]/94 py-20 text-[#F2F1EB] sm:py-28 lg:py-32"
        >
          <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            {/* Governing equation, centred above the chapter heading */}
            <div
              data-chapter-reveal
              className="mb-12 flex items-center justify-center gap-4 sm:gap-6"
              aria-hidden="true"
            >
              <span className="h-px w-10 bg-[#4B72FF]/40 sm:w-24" />
              <p className="whitespace-nowrap font-display text-[clamp(1.3rem,2.8vw,2.1rem)] italic leading-none text-[#F2F1EB]/90">
                ∂u/∂t + (u·∇)u ={" "}
                <span className="text-[#7D9BFF]">−∇p</span> +{" "}
                <span className="text-[#E08A6D]">ν∇²u</span>
              </p>
              <span className="h-px w-10 bg-[#4B72FF]/40 sm:w-24" />
            </div>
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
                  className="mt-3 font-display text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[1.04] tracking-[-0.02em] text-[#F2F1EB]"
                >
                  Ideas tested against{" "}
                  <span className="italic text-[#7D9BFF]">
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
                  <div
                    data-metric-value={metric.value}
                    className="font-display text-[clamp(2.8rem,4vw,4.4rem)] leading-none tabular-nums tracking-[-0.02em] text-[#F2F1EB]"
                  >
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
          className="border-b border-hairline bg-[#F2F1EB]/64 py-20 sm:py-24 lg:py-24"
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
                  Three flagship works, eight in total.
                </h2>
              </div>

              <Link
                href="/work"
                data-cursor="VIEW ALL"
                className="editorial-link font-mono text-[12px] tracking-[0.08em] text-[#171A18] transition-colors hover:text-[#3155D9]"
              >
                <span>VIEW ALL 8 WORKS</span>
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
                      className="group grid grid-cols-12 items-baseline gap-3 px-2 py-7 transition-colors hover:bg-[#EAE8E0]/70 sm:px-3"
                    >
                      <span
                        className={`col-span-2 font-mono text-[12px] sm:col-span-1 ${
                          isSelected ? "text-[#3155D9]" : "text-[#777A73]"
                        }`}
                      >
                        {project.index}
                      </span>

                      <div className="col-span-8 transition-transform duration-300 group-hover:translate-x-2 sm:col-span-9">
                        <h3
                          className={`font-display text-[clamp(1.75rem,2.6vw,2.6rem)] leading-[1.08] transition-colors ${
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
                <div className="flex h-full flex-col justify-between border border-hairline bg-[#EAE8E0]/90 p-6 shadow-[0_24px_60px_-28px_rgba(23,26,24,0.35)] backdrop-blur-md sm:p-8">
                  <div>
                    <div className="flex items-center justify-between border-b border-hairline pb-3 font-mono text-[10px] tracking-[0.1em] text-[#777A73]">
                      <span>PLATE {activeProject.index}</span>
                      <span className="text-right">{activeProject.role.toUpperCase()}</span>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5" role="group" aria-label="Preview a flagship project">
                      {primaryProjects.map((p, idx) => (
                        <button
                          key={p.slug}
                          type="button"
                          aria-pressed={idx === activeProjectIndex}
                          aria-label={`Preview ${p.title}`}
                          onClick={() => handleProjectSelect(idx)}
                          onMouseEnter={() => handleProjectSelect(idx)}
                          className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                            idx === activeProjectIndex
                              ? "border-[#171A18] bg-[#171A18] text-[#F2F1EB]"
                              : "border-[#171A18]/20 text-[#5B5E58] hover:border-[#3155D9] hover:text-[#3155D9]"
                          }`}
                        >
                          {p.index}
                        </button>
                      ))}
                      <span className="ml-2 font-mono text-[10px] tracking-[0.1em] text-[#777A73]">
                        SELECT PLATE
                      </span>
                    </div>

                    <div key={activeProject.slug} className="home-plate-in">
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

        {/* CHAPTER 04: DEDICATED PAGE PORTALS — GRAND FINALE */}
        <section
          id="home-portals"
          aria-labelledby="home-portals-heading"
          className="bg-[#F2F1EB]/88 py-20 sm:py-24 lg:py-28"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div
              data-chapter-reveal
              className="mb-12 grid grid-cols-1 gap-6 pb-10 lg:mb-14 lg:grid-cols-12 lg:items-end"
            >
              <div className="lg:col-span-8">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#D96C4C]">
                  04 / ENTER THE FIELD
                </p>
                <h2
                  id="home-portals-heading"
                  className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1.04] tracking-[-0.02em] text-[#171A18]"
                >
                  Begin where the{" "}
                  <span className="italic text-[#3155D9]">curiosity pulls.</span>
                </h2>
              </div>
              <div className="lg:col-span-4">
                <p className="max-w-[38ch] text-[15px] leading-[1.7] text-[#5B5E58]">
                  Every route below leads deeper into the same question — how
                  an idea survives contact with the real world.
                </p>
              </div>
            </div>

            <div
              data-chapter-reveal
              className="grid grid-cols-1 divide-y divide-[#171A18]/12 border border-hairline bg-[#EAE8E0]/60 shadow-[0_24px_60px_-28px_rgba(23,26,24,0.3)] lg:grid-cols-3 lg:divide-x lg:divide-y-0"
            >
              {directoryPortals.map((portal) => (
                <Link
                  key={portal.href}
                  href={portal.href}
                  data-cursor="OPEN"
                  className="group flex flex-col justify-between p-7 transition-colors duration-300 hover:bg-[#171A18] sm:p-9"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[#777A73] transition-colors duration-300 group-hover:text-[#F2F1EB]/55">
                      <span>
                        {portal.index} / {portal.label}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#7D9BFF]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-[30px] leading-[1.12] text-[#171A18] transition-colors duration-300 group-hover:text-[#F2F1EB]">
                      {portal.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.65] text-[#5B5E58] transition-colors duration-300 group-hover:text-[#F2F1EB]/70">
                      {portal.description}
                    </p>
                  </div>

                  <span className="mt-8 font-mono text-[11px] tracking-[0.08em] text-[#3155D9] transition-colors duration-300 group-hover:text-[#E08A6D]">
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
