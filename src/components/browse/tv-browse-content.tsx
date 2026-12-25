"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  useOnTheAirTvShows,
  usePopularTvShows,
  useTopRatedTvShows,
} from "@/hooks/queries/use-tv-shows";
import { useTrendingTvShows } from "@/hooks/queries/use-trending";
import { useTvGenres } from "@/hooks/queries/use-genres";
import { useDiscoverTvShows } from "@/hooks/queries/use-discover";
import type { MediaCardItem, TmdbTvShow } from "@/services/tmdb/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { MediaGrid } from "@/components/shared/media-grid";
import { PaginationControls } from "@/components/shared/pagination-controls";

type TvCategory = "popular" | "on-the-air" | "top-rated" | "trending";

const CATEGORIES: Array<{ id: TvCategory; label: string }> = [
  { id: "popular", label: "Popular" },
  { id: "on-the-air", label: "On The Air" },
  { id: "top-rated", label: "Top Rated" },
  { id: "trending", label: "Trending" },
];

function mapTvShows(shows?: TmdbTvShow[]): MediaCardItem[] {
  if (!shows) return [];
  return shows.map((s) => ({
    id: s.id,
    mediaType: "tv",
    title: s.name,
    posterPath: s.poster_path,
    backdropPath: s.backdrop_path,
    releaseDate: s.first_air_date,
    voteAverage: s.vote_average,
    overview: s.overview,
  }));
}

export function TvBrowseContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category") as TvCategory | null;
  const activeCategory: TvCategory = CATEGORIES.some(
    (c) => c.id === paramCategory
  )
    ? (paramCategory as TvCategory)
    : "popular";

  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  const { data: genres } = useTvGenres();

  const popular = usePopularTvShows(page);
  const onTheAir = useOnTheAirTvShows(page);
  const topRated = useTopRatedTvShows(page);
  const trending = useTrendingTvShows(page);

  const discoverByGenre = useDiscoverTvShows(
    {
      page,
      with_genres: selectedGenre ? String(selectedGenre) : undefined,
      sort_by:
        activeCategory === "top-rated"
          ? "vote_average.desc"
          : "popularity.desc",
    },
    Boolean(selectedGenre)
  );

  const activeQuery = selectedGenre
    ? discoverByGenre
    : activeCategory === "on-the-air"
      ? onTheAir
      : activeCategory === "top-rated"
        ? topRated
        : activeCategory === "trending"
          ? trending
          : popular;

  const items = useMemo(
    () => mapTvShows(activeQuery.data?.results),
    [activeQuery.data]
  );

  const handleCategoryChange = (cat: TvCategory) => {
    setSelectedGenre(null);
    setPage(1);
    router.push(`/tv?category=${cat}`, { scroll: false });
  };

  const handleGenreToggle = (genreId: number) => {
    setSelectedGenre((prev) => (prev === genreId ? null : genreId));
    setPage(1);
  };

  return (
    <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-12">
      <SectionHeader
        title="TV Shows"
        subtitle="Explore acclaimed series, trending shows, and episodes on the air"
      />

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#262626] pb-4 mb-5">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id && !selectedGenre;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={cn(
                "rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                isActive
                  ? "bg-[#F20D25] text-white"
                  : "bg-[#111111] border border-[#262626] text-[#A1A1AA] hover:text-white hover:bg-[#191919]"
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Genre Chips */}
      {genres && genres.length > 0 ? (
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-6">
          <button
            type="button"
            onClick={() => {
              setSelectedGenre(null);
              setPage(1);
            }}
            className={cn(
              "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              selectedGenre === null
                ? "bg-white text-[#080808]"
                : "bg-[#111111] border border-[#262626] text-[#A1A1AA] hover:text-white"
            )}
          >
            All Genres
          </button>
          {genres.map((genre) => (
            <button
              key={genre.id}
              type="button"
              onClick={() => handleGenreToggle(genre.id)}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                selectedGenre === genre.id
                  ? "bg-[#F20D25] text-white"
                  : "bg-[#111111] border border-[#262626] text-[#A1A1AA] hover:text-white"
              )}
            >
              {genre.name}
            </button>
          ))}
        </div>
      ) : null}

      <MediaGrid
        items={items}
        isLoading={activeQuery.isLoading}
        isError={activeQuery.isError}
        error={activeQuery.error}
        onRetry={() => activeQuery.refetch()}
      />

      <PaginationControls
        page={page}
        totalPages={activeQuery.data?.total_pages ?? 1}
        onPageChange={(newPage) => {
          setPage(newPage);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        isLoading={activeQuery.isFetching}
      />
    </main>
  );
}
