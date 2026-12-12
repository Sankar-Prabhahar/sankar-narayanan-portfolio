"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !wrapperRef.current) return;

    // Animate opacity only on outer wrapper so position:fixed WebGL descendants never shift
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapperRef.current,
        { opacity: 0.2 },
        {
          opacity: 1,
          duration: 0.36,
          ease: "power2.out",
          clearProps: "opacity",
        }
      );

      if (sweepRef.current) {
        gsap.fromTo(
          sweepRef.current,
          { scaleX: 0, transformOrigin: "left center", opacity: 1 },
          {
            scaleX: 1,
            duration: 0.28,
            ease: "power3.out",
            onComplete: () => {
              if (!sweepRef.current) return;
              gsap.to(sweepRef.current, {
                opacity: 0,
                duration: 0.2,
                ease: "power2.out",
              });
            },
          }
        );
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, [pathname]);

  return (
    <div ref={wrapperRef} className="min-h-full">
      <div
        ref={sweepRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-16 z-50 h-[1px] bg-[#3155D9] opacity-0"
      />
      {children}
    </div>
  );
}
