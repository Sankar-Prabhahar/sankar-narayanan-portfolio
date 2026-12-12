"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-[#F2F1EB] py-20 sm:py-28" aria-labelledby="error-heading">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <p className="font-mono text-[11px] tracking-[0.14em] text-[#D96C4C]">
          SYSTEM FAULT / RECOVERABLE
        </p>
        <h1
          id="error-heading"
          className="mt-4 font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.02em] text-[#171A18]"
        >
          Something disrupted the field.
        </h1>
        <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.7] text-[#5B5E58]">
          An unexpected error interrupted this page. Retrying usually resolves
          it — or return to the home origin.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 bg-[#171A18] px-5 py-3 text-[14px] font-medium text-[#F2F1EB] transition-colors hover:bg-[#3155D9]"
          >
            <span>Try again</span>
          </button>
          <Link
            href="/"
            className="editorial-link inline-flex items-center gap-2 text-[14px] font-medium text-[#171A18] transition-colors hover:text-[#3155D9]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
