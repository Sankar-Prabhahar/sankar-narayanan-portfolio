import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Page Not Found — ${siteConfig.name}`,
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[#F2F1EB] py-24 sm:py-32" aria-labelledby="not-found-heading">
      <span
        aria-hidden="true"
        className="ghost-outline pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[24vw] italic leading-none"
      >
        404
      </span>
      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <p className="font-mono text-[11px] tracking-[0.14em] text-[#D96C4C]">
          404 / OUT OF BOUNDS
        </p>
        <h1
          id="not-found-heading"
          className="mt-4 font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.02em] text-[#171A18]"
        >
          This coordinate doesn&apos;t exist.
        </h1>
        <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.7] text-[#5B5E58]">
          The page you followed has drifted outside the mapped field. Head back
          to the origin, or continue to selected work.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#171A18] px-5 py-3 text-[14px] font-medium text-[#F2F1EB] transition-colors hover:bg-[#3155D9]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <Link
            href="/work"
            className="editorial-link inline-flex items-center gap-2 text-[14px] font-medium text-[#171A18] transition-colors hover:text-[#3155D9]"
          >
            <span>Explore selected work</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
