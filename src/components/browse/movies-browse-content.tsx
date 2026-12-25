"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { usePopularMovies } from "@/hooks/queries/use-popular-movies";
import {
  useNowPlayingMovies,
  useTopRatedMovies,
  useUpcomingMovies,
} from "@/hooks/queries/use-now-playing";
import { useMovieGenres } from "@/hooks/queries/use-genres";
import { useDiscoverMovies } from "@/hooks/queries/use-discover";
import type { MediaCardItem, TmdbMovie } from "@/services/tmdb/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { MediaGrid } from "@/components/shared/media-grid";
import { PaginationControls } from "@/components/shared/pagination-controls";

type MovieCategory = "popular" | "now-playing" | "top-rated" | "upcoming";

const CATEGORIES: Array<{ id: MovieCategory; label: string }> = [
  { id: "popular", label: "Popular" },
  { id: "now-playing", label: "Now Playing" },
  { id: "top-rated", label: "Top Rated" },
  { id: "upcoming", label: "Upcoming" },
];

function mapMovies(movies?: TmdbMovie[]): MediaCardItem[] {
  if (!movies) return [];
  return movies.map((m) => ({
    id: m.id,
    mediaType: "movie",
    title: m.title,
    posterPath: m.poster_path,
    backdropPath: m.backdrop_path,
    releaseDate: m.release_date,
    voteAverage: m.vote_average,
    overview: m.overview,
  }));
}

export function MoviesBrowseContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category") as MovieCategory | null;
  const activeCategory: MovieCategory = CATEGORIES.some(
    (c) => c.id === paramCategory
  )
    ? (paramCategory as MovieCategory)
    : "popular";

  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  const { data: genres } = useMovieGenres();

  const popular = usePopularMovies(page);
  const nowPlaying = useNowPlayingMovies(page);
  const topRated = useTopRatedMovies(page);
  const upcoming = useUpcomingMovies(page);

  const discoverByGenre = useDiscoverMovies(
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
    : activeCategory === "now-playing"
      ? nowPlaying
      : activeCategory === "top-rated"
        ? topRated
        : activeCategory === "upcoming"
          ? upcoming
          : popular;

  const items = useMemo(
    () => mapMovies(activeQuery.data?.results),
    [activeQuery.data]
  );

  const handleCategoryChange = (cat: MovieCategory) => {
    setSelectedGenre(null);
    setPage(1);
    router.push(`/movies?category=${cat}`, { scroll: false });
  };

  const handleGenreToggle = (genreId: number) => {
    setSelectedGenre((prev) => (prev === genreId ? null : genreId));
    setPage(1);
  };

  return (
    <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-12">
      <SectionHeader
        title="Movies"
        subtitle="Browse theatrical releases, top-rated classics, and audience favorites"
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
        showFullDate={activeCategory === "upcoming" && !selectedGenre}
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
