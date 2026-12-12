"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-research-line]", {
        yPercent: 105,
        duration: 0.76,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from("[data-research-fade]", {
        y: 16,
        opacity: 0,
        duration: 0.62,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });

      gsap.from("[data-exp-item]", {
        y: 16,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="research"
      ref={sectionRef}
      className="bg-[#F2F1EB] py-14 sm:py-18 lg:py-22"
      aria-labelledby="research-heading"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Page header */}
        <div className="grid grid-cols-1 gap-8 border-b border-hairline pb-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p
              data-research-fade
              className="font-mono text-[11px] tracking-[0.12em] text-[#777A73]"
            >
              {siteConfig.researchSection.eyebrow}
            </p>
            <h1
              id="research-heading"
              className="mt-3 overflow-hidden pb-1 font-display text-[clamp(2.5rem,4.5vw,3.9rem)] leading-[1.04] tracking-[-0.02em] text-[#171A18]"
            >
              <span data-research-line className="block">
                {siteConfig.researchSection.heading}
              </span>
            </h1>
          </div>
          <div data-research-fade className="lg:col-span-5">
            <p className="max-w-[46ch] text-[15px] leading-[1.7] text-[#5B5E58]">
              Peer-reviewed computational physics research, ongoing academic
              collaboration in quantum machine learning, field engineering
              leadership, and open-source model development.
            </p>
          </div>
        </div>

        {/* Highlighted Publication Monograph Strip */}
        <div
          data-research-fade
          className="my-10 grid grid-cols-1 border border-[#171A18]/18 bg-[#111918] text-[#F2F1EB] lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
            <div>
              <span className="font-mono text-[10px] tracking-[0.12em] text-[#D96C4C]">
                FEATURED PUBLICATION · FIRST AUTHOR
              </span>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] text-[#F2F1EB]">
                Physics-informed machine learning for arterial stenosis detection
                and quantification
              </h2>
              <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.7] text-[#F2F1EB]/72">
                Published in the peer-reviewed NSRI archive. Embeds physical
                constraints into neural learning so sparse vascular observations
                remain consistent with governing fluid mechanics.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Link
                href="/work/pinn-research"
                data-cursor="READ"
                className="inline-flex items-center gap-2 border border-[#F2F1EB] bg-[#F2F1EB] px-4 py-2 text-[13px] font-medium text-[#111918] transition-colors hover:border-[#3155D9] hover:bg-[#3155D9] hover:text-[#F2F1EB]"
              >
                <span>Open research case study</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <span className="font-mono text-[11px] text-[#F2F1EB]/55">
                COMPUTATIONAL STUDY · NOT CLINICALLY VALIDATED
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between border-t border-[#F2F1EB]/12 bg-[#F2F1EB]/[0.03] p-6 sm:p-8 lg:col-span-4 lg:border-l lg:border-t-0">
            <div className="font-mono text-[10px] tracking-[0.1em] text-[#F2F1EB]/55">
              OBJECTIVE STRUCTURE
            </div>
            <div className="my-5 font-mono text-[14px] leading-relaxed text-[#F2F1EB]">
              L = L<sub className="text-[#4B72FF]">data</sub> + λ·L
              <sub className="text-[#D96C4C]">physics</sub> + L
              <sub>boundary</sub>
            </div>
            <div className="font-mono text-[11px] text-[#F2F1EB]/60">
              NSRI Archive · Peer-Reviewed
            </div>
          </div>
        </div>

        {/* Experience & Research Timeline */}
        <div className="grid grid-cols-1 gap-10 pt-4 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#777A73]">
              RESEARCH &amp; ENGINEERING RECORD
            </h2>
            <p className="mt-3 text-[14px] leading-[1.7] text-[#5B5E58]">
              Factual record of independent research, academic internship work,
              and applied software/AI roles. Ongoing unpublished work omits
              confidential findings.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#171A18]/12 border-y border-hairline">
              {siteConfig.researchSection.experiences.map((exp, idx) => (
                <li
                  key={exp.id}
                  data-exp-item
                  className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <div className="font-mono text-[11px] text-[#3155D9]">
                      0{idx + 1} · {exp.period.toUpperCase()}
                    </div>
                    <div className="mt-1.5 text-[15px] font-semibold text-[#171A18]">
                      {exp.organization}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#777A73]">
                      {exp.location}
                    </div>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="text-[19px] font-semibold tracking-[-0.01em] text-[#171A18]">
                      {exp.role}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.68] text-[#5B5E58]">
                      {exp.summary}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {exp.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#5B5E58]"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 bg-[#171A18]/45"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    {exp.note && (
                      <p className="mt-3 border-l-2 border-[#D96C4C] pl-3 font-mono text-[11px] leading-relaxed text-[#5B5E58]">
                        {exp.note}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
