import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-hairline bg-[#F2F1EB] print:hidden">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href="/"
            className="text-[14px] font-medium text-[#171A18] transition-colors hover:text-[#3155D9]"
          >
            {siteConfig.name}
          </Link>
          <span className="h-3 w-px bg-[#171A18]/20" aria-hidden="true" />
          <span className="font-mono text-[12px] tracking-[0.04em] text-[#777A73]">
            {siteConfig.location}
          </span>
          <span className="h-3 w-px bg-[#171A18]/20" aria-hidden="true" />
          <span className="font-mono text-[12px] text-[#777A73]">
            © {currentYear}
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="editorial-link font-mono text-[11px] tracking-[0.06em] text-[#5B5E58] transition-colors hover:text-[#3155D9]"
            >
              {item.label.toUpperCase()}
            </Link>
          ))}
        </nav>

        {/* Small restrained visual signature: parametric channel mark */}
        <div className="flex items-center gap-3 text-[#777A73]">
          <svg
            width="64"
            height="18"
            viewBox="0 0 64 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="opacity-75"
          >
            <path
              d="M1 3C16 3 22 6.5 32 6.5C42 6.5 48 3 63 3"
              stroke="#171A18"
              strokeWidth="1"
            />
            <path
              d="M1 15C16 15 22 11.5 32 11.5C42 11.5 48 15 63 15"
              stroke="#171A18"
              strokeWidth="1"
            />
            <path
              d="M2 9H62"
              stroke="#3155D9"
              strokeWidth="1"
              strokeDasharray="2 3"
            />
            <circle cx="32" cy="9" r="2" fill="#D96C4C" />
          </svg>
          <span className="font-mono text-[11px] tracking-[0.08em]">
            FIELD / REALITY
          </span>
        </div>
      </div>
    </footer>
  );
}
