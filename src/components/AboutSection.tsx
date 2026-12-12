"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCode, setSelectedCode] = useState<string>(
    siteConfig.aboutSection.interests[0].code
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-about-line]", {
        yPercent: 105,
        duration: 0.75,
        clearProps: "transform",
      })
        .from(
          "[data-about-fade]",
          {
            y: 16,
            opacity: 0,
            duration: 0.58,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.45"
        )
        .from(
          "[data-about-row]",
          {
            y: 10,
            opacity: 0,
            duration: 0.42,
            stagger: 0.05,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#F2F1EB] py-14 sm:py-18 lg:py-22"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: editorial narrative */}
          <div className="lg:col-span-6">
            <p
              data-about-fade
              className="font-mono text-[11px] tracking-[0.12em] text-[#777A73]"
            >
              {siteConfig.aboutSection.eyebrow}
            </p>
            <h1
              id="about-heading"
              className="mt-3 overflow-hidden pb-1 font-display text-[clamp(2.5rem,4.4vw,3.8rem)] leading-[1.05] tracking-[-0.02em] text-[#171A18]"
            >
              <span data-about-line className="block">
                {siteConfig.aboutSection.heading}
              </span>
            </h1>

            <div
              data-about-fade
              className="mt-8 space-y-5 text-[16px] leading-[1.75] text-[#5B5E58] sm:text-[17px]"
            >
              {siteConfig.aboutSection.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[52ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div data-about-fade className="mt-10 border-t border-hairline pt-6">
              <div className="font-mono text-[11px] tracking-[0.1em] text-[#777A73]">
                WORKING METHOD
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="border border-hairline bg-[#EAE8E0]/45 p-4">
                  <div className="font-mono text-[10px] text-[#3155D9]">01</div>
                  <div className="mt-1.5 text-[14px] font-semibold text-[#171A18]">
                    Model the physics
                  </div>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#5B5E58]">
                    Start with the constraints of the real environment, not just
                    a benchmark dataset.
                  </p>
                </div>
                <div className="border border-hairline bg-[#EAE8E0]/45 p-4">
                  <div className="font-mono text-[10px] text-[#3155D9]">02</div>
                  <div className="mt-1.5 text-[14px] font-semibold text-[#171A18]">
                    Build the prototype
                  </div>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#5B5E58]">
                    Move equations into software, embedded hardware, or wearable
                    form factors quickly.
                  </p>
                </div>
                <div className="border border-hairline bg-[#EAE8E0]/45 p-4">
                  <div className="font-mono text-[10px] text-[#D96C4C]">03</div>
                  <div className="mt-1.5 text-[14px] font-semibold text-[#171A18]">
                    Test in reality
                  </div>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#5B5E58]">
                    Put systems in front of actual farmers, students, routes, and
                    edge cases.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: interactive editorial notebook / discipline index */}
          <div data-about-fade className="lg:col-span-6">
            <div className="border border-hairline bg-[#EAE8E0]/55 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-hairline pb-3">
                <span className="font-mono text-[11px] tracking-[0.1em] text-[#777A73]">
                  RESEARCH &amp; ENGINEERING INTERESTS
                </span>
                <span className="font-mono text-[11px] text-[#3155D9]">
                  INDEX 01–06
                </span>
              </div>

              <dl className="mt-4 divide-y divide-[#171A18]/10">
                {siteConfig.aboutSection.interests.map((interest) => {
                  const isActive = selectedCode === interest.code;
                  return (
                    <div
                      key={interest.code}
                      data-about-row
                      role="button"
                      tabIndex={0}
                      aria-pressed={isActive}
                      onMouseEnter={() => setSelectedCode(interest.code)}
                      onFocus={() => setSelectedCode(interest.code)}
                      onClick={() => setSelectedCode(interest.code)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedCode(interest.code);
                        }
                      }}
                      className={`grid cursor-pointer grid-cols-1 gap-1 px-2 py-4 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-4 ${
                        isActive ? "bg-[#F2F1EB]" : ""
                      }`}
                    >
                      <dt className="flex items-baseline gap-3 sm:col-span-5">
                        <span
                          className={`font-mono text-[11px] ${
                            isActive ? "text-[#D96C4C]" : "text-[#3155D9]"
                          }`}
                        >
                          {interest.code}
                        </span>
                        <span className="text-[15px] font-medium text-[#171A18]">
                          {interest.title}
                        </span>
                      </dt>
                      <dd className="text-[13px] leading-relaxed text-[#5B5E58] sm:col-span-7">
                        {interest.detail}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
                <Link
                  href="/work"
                  data-cursor="VIEW"
                  className="inline-flex items-center gap-2 bg-[#171A18] px-4 py-2.5 text-[13px] font-medium text-[#F2F1EB] transition-colors hover:bg-[#3155D9]"
                >
                  <span>Explore systems built</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="editorial-link text-[13px] font-medium text-[#171A18] hover:text-[#3155D9]"
                >
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
