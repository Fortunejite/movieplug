"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { MediaCardItem } from "@/services/tmdb/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { CarouselSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { MovieCard } from "./movie-card";

interface MovieCarouselProps {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  items?: MediaCardItem[];
  isLoading?: boolean;
  isError?: boolean;
  error?: unknown;
  onRetry?: () => void;
  showFullDate?: boolean;
  className?: string;
}

export function MovieCarousel({
  title,
  subtitle,
  viewAllHref,
  items = [],
  isLoading = false,
  isError = false,
  error,
  onRetry,
  showFullDate = false,
  className,
}: MovieCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 12);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 12);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [items, updateScrollButtons]);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.78, 320);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  if (isLoading) {
    return (
      <section className={cn("w-full", className)}>
        <CarouselSkeleton />
      </section>
    );
  }

  return (
    <section className={cn("w-full", className)}>
      <SectionHeader
        title={title}
        subtitle={subtitle}
        viewAllHref={viewAllHref}
      />

      {isError ? (
        <ErrorState error={error} onRetry={onRetry} />
      ) : items.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="group/carousel relative">
          {/* Desktop Left Arrow */}
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            aria-label={`Scroll ${title} left`}
            disabled={!canScrollLeft}
            className={cn(
              "hidden md:flex absolute -left-3 top-[38%] z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#262626] bg-[#111111]/95 text-white shadow-xl backdrop-blur-md transition-all duration-200 cursor-pointer",
              canScrollLeft
                ? "opacity-0 group-hover/carousel:opacity-100 hover:bg-[#F20D25] hover:border-[#F20D25]"
                : "opacity-0 pointer-events-none"
            )}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Scrollable Track */}
          <div
            ref={scrollRef}
            onScroll={updateScrollButtons}
            className="flex gap-3.5 sm:gap-4 md:gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory md:snap-none scroll-smooth pb-2"
          >
            {items.map((item, idx) => (
              <div
                key={`${item.mediaType}-${item.id}`}
                className="w-[44%] sm:w-[30%] md:w-[22%] lg:w-[18%] xl:w-[15.5%] shrink-0 snap-start"
              >
                <MovieCard
                  item={item}
                  showFullDate={showFullDate}
                  priority={idx < 3}
                />
              </div>
            ))}
          </div>

          {/* Desktop Right Arrow */}
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            aria-label={`Scroll ${title} right`}
            disabled={!canScrollRight}
            className={cn(
              "hidden md:flex absolute -right-3 top-[38%] z-20 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#262626] bg-[#111111]/95 text-white shadow-xl backdrop-blur-md transition-all duration-200 cursor-pointer",
              canScrollRight
                ? "opacity-0 group-hover/carousel:opacity-100 hover:bg-[#F20D25] hover:border-[#F20D25]"
                : "opacity-0 pointer-events-none"
            )}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
