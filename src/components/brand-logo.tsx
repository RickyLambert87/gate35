import { cn } from "@/lib/utils";

interface BrandLogoProps {
  studio?: boolean;
  compact?: boolean;
  className?: string;
}

export const BrandLogo = ({
  studio = false,
  compact = false,
  className,
}: BrandLogoProps) => {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width="34"
        height="26"
        viewBox="0 0 36 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="26"
          rx="2"
          fill="#1B1916"
          stroke="#413B33"
          strokeWidth="1.4"
        />
        <rect x="3.5" y="5" width="2.2" height="3.2" fill="#ACA395" />
        <rect x="3.5" y="12.4" width="2.2" height="3.2" fill="#ACA395" />
        <rect x="3.5" y="19.8" width="2.2" height="3.2" fill="#ACA395" />
        <rect x="30.3" y="5" width="2.2" height="3.2" fill="#ACA395" />
        <rect x="30.3" y="12.4" width="2.2" height="3.2" fill="#ACA395" />
        <rect x="30.3" y="19.8" width="2.2" height="3.2" fill="#ACA395" />
        <rect
          x="8.5"
          y="5"
          width="19"
          height="18"
          rx="1"
          fill="#0A0908"
          stroke="#F4EFE6"
          strokeWidth="1.2"
        />
        <path
          d="M11 8.5V7.5H12.5M25 8.5V7.5H23.5M11 19.5V20.5H12.5M25 19.5V20.5H23.5"
          stroke="#D4A853"
          strokeWidth="1.2"
        />
        <circle cx="18" cy="14" r="3.2" fill="#E85D2A" />
      </svg>

      {!compact && (
        <span className="inline-flex items-baseline gap-1.5 leading-none">
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            Gate
          </span>
          <span className="font-mono text-xs font-semibold tracking-wider text-brass px-1.5 py-0.5 border border-brass/35 rounded-[2px] bg-brass/15 -translate-y-[1px]">
            35
          </span>
        </span>
      )}

      {studio && (
        <span className="hidden sm:inline-flex items-center pl-2.5 ml-0.5 border-l border-border-strong font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-brass">
          Studio
        </span>
      )}
    </div>
  );
};
