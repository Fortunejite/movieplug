"use client";

import type { MediaCardItem } from "@/services/tmdb/types";
import { MovieCard } from "@/components/movies/movie-card";
import { SkeletonBlock } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";

interface MediaGridProps {
  items?: MediaCardItem[];
  isLoading?: boolean;
  isError?: boolean;
  error?: unknown;
  onRetry?: () => void;
  showFullDate?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

export function MediaGrid({
  items = [],
  isLoading = false,
  isError = false,
  error,
  onRetry,
  showFullDate = false,
  emptyTitle = "No titles found",
  emptyDescription = "Try adjusting your filters or selecting a different category.",
}: MediaGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
        {Array.from({ length: 18 }).map((_, idx) => (
          <div key={idx} className="space-y-2.5">
            <SkeletonBlock className="aspect-[2/3] w-full rounded-xl" />
            <SkeletonBlock className="h-4 w-4/5" />
            <SkeletonBlock className="h-3.5 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return <ErrorState error={error} onRetry={onRetry} />;
  }

  if (items.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
      {items.map((item, idx) => (
        <MovieCard
          key={`${item.mediaType}-${item.id}`}
          item={item}
          showFullDate={showFullDate}
          priority={idx < 6}
        />
      ))}
    </div>
  );
}
