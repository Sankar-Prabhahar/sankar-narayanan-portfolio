"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight, Mail, FileText, Copy, Check } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Never render placeholder/dead links, even if one is re-added to config.
  const visibleLinks = siteConfig.contactSection.links.filter(
    (l) =>
      !l.isPlaceholder &&
      !l.href.includes("YOUR_") &&
      !l.href.includes("example.com")
  );
  const emailLink = visibleLinks.find((l) => l.id === "email");
  const emailAddress = emailLink?.handle ?? "";

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-contact-line]", {
        yPercent: 105,
        duration: 0.75,
        clearProps: "transform",
      })
        .from(
          "[data-contact-fade]",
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
          "[data-contact-row]",
          {
            y: 12,
            opacity: 0,
            duration: 0.45,
            stagger: 0.06,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    if (!emailAddress || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked; fallback silently
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F2F1EB] py-16 sm:py-20 lg:py-28"
      aria-labelledby="contact-heading"
    >
      <span
        aria-hidden="true"
        className="ghost-outline pointer-events-none absolute -top-4 right-2 hidden select-none font-display text-[12rem] italic leading-none lg:block"
      >
        contact
      </span>
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p
              data-contact-fade
              className="flex items-center gap-3 font-mono text-[11px] tracking-[0.12em] text-[#777A73]"
            >
              <span className="h-px w-8 bg-[#3155D9]" aria-hidden="true" />
              {siteConfig.contactSection.eyebrow}
            </p>
            <h1
              id="contact-heading"
              className="mt-4 overflow-hidden pb-1 font-display text-[clamp(2.8rem,5.2vw,4.9rem)] leading-[1.02] tracking-[-0.02em] text-[#171A18]"
            >
              <span data-contact-line className="block">
                {siteConfig.contactSection.heading}
              </span>
            </h1>
            <p
              data-contact-fade
              className="mt-6 max-w-[46ch] text-[16px] leading-[1.72] text-[#5B5E58] sm:text-[17px]"
            >
              {siteConfig.contactSection.copy}
            </p>

            {emailAddress && (
              <div
                data-contact-fade
                className="mt-8 flex max-w-full flex-wrap items-center gap-3 border border-hairline bg-[#EAE8E0]/60 px-4 py-3 sm:inline-flex"
              >
                <span className="break-all font-mono text-[12px] text-[#171A18]">
                  {emailAddress}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="COPY"
                  className="inline-flex items-center gap-1.5 border border-[#171A18]/20 bg-[#F2F1EB] px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#171A18] transition-colors hover:border-[#3155D9] hover:text-[#3155D9]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3 w-3 text-[#3155D9]"
                        aria-hidden="true"
                      />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>COPY ADDRESS</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="border-t border-hairline">
              {visibleLinks.map((link) => {
                const isInternal = !link.isExternal && link.href.startsWith("/");
                const content = (
                  <>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                      <div className="flex items-center gap-2.5">
                        {link.id === "email" && (
                          <Mail
                            className="h-4 w-4 text-[#777A73] transition-colors duration-300 group-hover:text-[#7D9BFF]"
                            aria-hidden="true"
                          />
                        )}
                        {link.id === "cv" && (
                          <FileText
                            className="h-4 w-4 text-[#777A73] transition-colors duration-300 group-hover:text-[#7D9BFF]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-[17px] font-medium text-[#171A18] transition-colors duration-300 group-hover:text-[#F2F1EB]">
                          {link.label}
                        </span>
                      </div>
                      <span className="break-all font-mono text-[11px] text-[#777A73] transition-colors duration-300 group-hover:text-[#F2F1EB]/60 sm:hidden">
                        {link.handle}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden font-mono text-[12px] text-[#777A73] transition-colors duration-300 group-hover:text-[#F2F1EB]/60 sm:inline">
                        {link.handle}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#777A73] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7D9BFF]"
                        aria-hidden="true"
                      />
                    </div>
                  </>
                );

                return isInternal ? (
                  <Link
                    key={link.id}
                    href={link.href}
                    data-contact-row
                    data-cursor="OPEN"
                    className="group flex items-center justify-between gap-4 border-b border-hairline px-3 py-5 transition-colors duration-300 hover:bg-[#171A18]"
                  >
                    {content}
                  </Link>
                ) : (
                  <a
                    key={link.id}
                    href={link.href}
                    data-contact-row
                    data-cursor="OPEN"
                    target={link.isExternal ? "_blank" : undefined}
                    rel={link.isExternal ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 border-b border-hairline px-3 py-5 transition-colors duration-300 hover:bg-[#171A18]"
                  >
                    {content}
                  </a>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
