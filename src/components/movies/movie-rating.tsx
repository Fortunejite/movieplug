import { Star } from "lucide-react";
import { cn, formatRating } from "@/lib/utils";

interface MovieRatingProps {
  rating?: number | null;
  variant?: "badge" | "inline";
  className?: string;
}

export function MovieRating({
  rating,
  variant = "badge",
  className,
}: MovieRatingProps) {
  const formatted = formatRating(rating);

  if (variant === "inline") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-white",
          className
        )}
      >
        <Star className="h-3.5 w-3.5 fill-[#FF650D] text-[#FF650D]" />
        <span>{formatted}</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 px-2 py-0.5 text-[11px] font-semibold text-white",
        className
      )}
    >
      <Star className="h-3 w-3 fill-[#FF650D] text-[#FF650D]" />
      <span>{formatted}</span>
    </span>
  );
}
