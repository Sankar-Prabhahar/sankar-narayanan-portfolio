"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function EditorialCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!ring || !dot || !label) return;

    // GPU-accelerated zero-re-render tracking
    const xRing = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });

    let visible = false;

    const show = () => {
      if (visible) return;
      visible = true;
      gsap.to([ring, dot], { opacity: 1, duration: 0.2, overwrite: "auto" });
    };

    const hide = () => {
      visible = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.2, overwrite: "auto" });
    };

    const onMove = (e: PointerEvent) => {
      show();
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTrigger = target.closest<HTMLElement>("[data-cursor]");
      const interactive = target.closest<HTMLElement>("a, button");

      if (cursorTrigger) {
        const mode = cursorTrigger.getAttribute("data-cursor") || "";
        label.textContent = mode;
        gsap.to(ring, {
          scale: mode === "PROBE" ? 1.35 : 1.55,
          borderColor: mode === "PROBE" ? "#D96C4C" : "#3155D9",
          duration: 0.24,
          ease: "power2.out",
        });
        gsap.to(label, { opacity: 1, duration: 0.2 });
      } else if (interactive) {
        label.textContent = "";
        gsap.to(ring, {
          scale: 1.4,
          borderColor: "#3155D9",
          duration: 0.22,
          ease: "power2.out",
        });
        gsap.to(label, { opacity: 0, duration: 0.15 });
      } else {
        label.textContent = "";
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(23, 26, 24, 0.36)",
          duration: 0.22,
          ease: "power2.out",
        });
        gsap.to(label, { opacity: 0, duration: 0.15 });
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden md:block print:hidden"
    >
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-3.5 -mt-3.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#171A18]/45 shadow-[0_0_0_1px_rgba(242,241,235,0.35)] opacity-0 will-change-transform"
      >
        <span
          ref={labelRef}
          className="absolute left-9 whitespace-nowrap bg-[#171A18] px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] text-[#F2F1EB] opacity-0"
        />
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-0.5 -mt-0.5 h-1 w-1 rounded-full bg-[#3155D9] opacity-0 will-change-transform"
      />
    </div>
  );
}
