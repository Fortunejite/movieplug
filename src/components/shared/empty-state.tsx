import { Film } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export function EmptyState({
  title = "Nothing to show right now",
  description = "Check back soon for new releases and curated titles.",
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center rounded-xl border border-[#262626] bg-[#111111] px-6 py-12",
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#191919] border border-[#262626] text-[#A1A1AA] mb-4">
        <Film className="h-5 w-5" />
      </div>
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#A1A1AA]">{description}</p>
    </div>
  );
}
