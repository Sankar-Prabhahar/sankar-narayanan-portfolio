"use client";

import { Printer } from "lucide-react";

export function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      data-cursor="PRINT"
      className="inline-flex items-center gap-2 border border-[#171A18] bg-[#171A18] px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-[#F2F1EB] transition-colors hover:border-[#3155D9] hover:bg-[#3155D9] print:hidden"
    >
      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
      <span>PRINT / SAVE AS PDF</span>
    </button>
  );
}
