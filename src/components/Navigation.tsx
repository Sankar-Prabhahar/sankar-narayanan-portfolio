"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Navigation() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenForPath(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen || !drawerRef.current) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-mobile-nav-item]", {
        x: -12,
        opacity: 0,
        duration: 0.32,
        stagger: 0.045,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, drawerRef);

    return () => ctx.revert();
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname !== null &&
        (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-[#F2F1EB]/92 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group inline-flex items-baseline gap-2.5 text-[#171A18] transition-opacity hover:opacity-80"
          aria-label="Sankara Narayanan — Home"
        >
          <span className="font-mono text-[13px] font-medium tracking-[0.2em]">
            {siteConfig.wordmark}
          </span>
          <span className="hidden font-mono text-[11px] text-[#777A73] sm:inline">
            / FIELD &amp; REALITY
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <ul className="flex items-center gap-7">
            {siteConfig.navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`editorial-link inline-flex items-center gap-1.5 text-[14px] font-medium tracking-[-0.01em] transition-colors ${
                      active
                        ? "text-[#3155D9]"
                        : "text-[#171A18] hover:text-[#3155D9]"
                    }`}
                  >
                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#3155D9]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <span className="h-3.5 w-px bg-[#171A18]/15" aria-hidden="true" />

          <Link
            href={siteConfig.cvLink.href}
            data-cursor="CV"
            className="inline-flex items-center gap-1.5 border border-[#171A18]/20 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[#171A18] transition-colors hover:border-[#3155D9] hover:text-[#3155D9]"
            title="View / Print Curriculum Vitae"
          >
            <span>{siteConfig.cvLink.label}</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#171A18]/15 text-[#171A18] transition-colors hover:border-[#171A18]/40 md:hidden"
          onClick={() =>
            setOpenForPath((prev) => (prev === pathname ? null : pathname))
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
        >
          {mobileOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          ref={drawerRef}
          id="mobile-navigation-menu"
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-[#F2F1EB] px-5 py-6 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#171A18]/10">
            {siteConfig.navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href} data-mobile-nav-item>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpenForPath(null)}
                    className={`flex items-center justify-between py-3.5 text-[16px] font-medium transition-colors ${
                      active
                        ? "text-[#3155D9]"
                        : "text-[#171A18] hover:text-[#3155D9]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] text-[#777A73]">
                      ↗
                    </span>
                  </Link>
                </li>
              );
            })}
            <li data-mobile-nav-item>
              <Link
                href={siteConfig.cvLink.href}
                onClick={() => setOpenForPath(null)}
                className="flex items-center justify-between py-3.5 font-mono text-[13px] tracking-[0.08em] text-[#3155D9]"
              >
                <span>CURRICULUM VITAE</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
