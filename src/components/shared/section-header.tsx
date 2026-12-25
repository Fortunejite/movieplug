import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  viewAllHref,
  viewAllLabel = "View All",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-end justify-between gap-4 mb-5 sm:mb-6",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="mt-1.5 h-6 w-1 rounded-full bg-[#F20D25] shrink-0"
        />
        <div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] leading-none tracking-wide text-white">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">{subtitle}</p>
          ) : null}
        </div>
      </div>

      {viewAllHref ? (
        <Link
          href={viewAllHref}
          className="group inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors shrink-0 pb-0.5"
        >
          <span>{viewAllLabel}</span>
          <ChevronRight className="h-4 w-4 text-[#F20D25] transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      ) : null}
    </div>
  );
}
