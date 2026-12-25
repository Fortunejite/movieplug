"use client";

import { useMemo, useState } from "react";
import { Film, RotateCcw, SlidersHorizontal, Tv } from "lucide-react";
import { useMovieGenres, useTvGenres } from "@/hooks/queries/use-genres";
import {
  useDiscoverMovies,
  useDiscoverTvShows,
} from "@/hooks/queries/use-discover";
import type {
  MediaCardItem,
  TmdbDiscoverParams,
  TmdbMovie,
  TmdbTvShow,
} from "@/services/tmdb/types";
import { cn } from "@/lib/utils";
import { SectionHeader } from "@/components/shared/section-header";
import { MediaGrid } from "@/components/shared/media-grid";
import { PaginationControls } from "@/components/shared/pagination-controls";

type MediaType = "movie" | "tv";

const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Most Popular" },
  { value: "vote_average.desc", label: "Highest Rated" },
  { value: "primary_release_date.desc", label: "Newest Releases" },
  { value: "vote_count.desc", label: "Most Voted" },
] as const;

const MIN_RATING_OPTIONS = [
  { value: 0, label: "Any Rating" },
  { value: 6, label: "6.0+" },
  { value: 7, label: "7.0+" },
  { value: 8, label: "8.0+" },
] as const;

const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({ length: 25 }, (_, i) => CURRENT_YEAR - i);

function mapResults(
  mediaType: MediaType,
  results?: Array<TmdbMovie | TmdbTvShow>
): MediaCardItem[] {
  if (!results) return [];
  if (mediaType === "tv") {
    return (results as TmdbTvShow[]).map((s) => ({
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
  return (results as TmdbMovie[]).map((m) => ({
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

export function DiscoverContent() {
  const [mediaType, setMediaType] = useState<MediaType>("movie");
  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState<string>("popularity.desc");
  const [year, setYear] = useState<number | undefined>(undefined);
  const [minRating, setMinRating] = useState<number>(0);
  const [page, setPage] = useState(1);

  const movieGenres = useMovieGenres();
  const tvGenres = useTvGenres();
  const genres = mediaType === "movie" ? movieGenres.data : tvGenres.data;

  const params: TmdbDiscoverParams = useMemo(() => {
    const resolvedSort =
      mediaType === "tv" && sortBy === "primary_release_date.desc"
        ? "first_air_date.desc"
        : sortBy;

    return {
      page,
      sort_by: resolvedSort,
      with_genres:
        selectedGenres.length > 0 ? selectedGenres.join(",") : undefined,
      ...(mediaType === "movie"
        ? { primary_release_year: year }
        : { first_air_date_year: year }),
      ...(minRating > 0 ? { "vote_average.gte": minRating } : {}),
    };
  }, [mediaType, page, sortBy, selectedGenres, year, minRating]);

  const discoverMovies = useDiscoverMovies(params, mediaType === "movie");
  const discoverTv = useDiscoverTvShows(params, mediaType === "tv");

  const activeQuery = mediaType === "movie" ? discoverMovies : discoverTv;
  const items = useMemo(
    () => mapResults(mediaType, activeQuery.data?.results),
    [mediaType, activeQuery.data]
  );

  const toggleGenre = (genreId: number) => {
    setSelectedGenres((prev) =>
      prev.includes(genreId)
        ? prev.filter((id) => id !== genreId)
        : [...prev, genreId]
    );
    setPage(1);
  };

  const resetFilters = () => {
    setSelectedGenres([]);
    setSortBy("popularity.desc");
    setYear(undefined);
    setMinRating(0);
    setPage(1);
  };

  const hasActiveFilters =
    selectedGenres.length > 0 ||
    sortBy !== "popularity.desc" ||
    year !== undefined ||
    minRating > 0;

  return (
    <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-12">
      <SectionHeader
        title="Discover"
        subtitle="Filter across thousands of films and series by genre, year, and rating"
      />

      {/* Filter Toolbar */}
      <div className="mb-8 rounded-xl border border-[#262626] bg-[#111111] p-4 sm:p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Media Type Toggle */}
          <div className="inline-flex rounded-lg bg-[#080808] p-1 border border-[#262626]">
            <button
              type="button"
              onClick={() => {
                setMediaType("movie");
                setSelectedGenres([]);
                setPage(1);
              }}
              className={cn(
                "inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                mediaType === "movie"
                  ? "bg-[#F20D25] text-white"
                  : "text-[#A1A1AA] hover:text-white"
              )}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Movies</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMediaType("tv");
                setSelectedGenres([]);
                setPage(1);
              }}
              className={cn(
                "inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                mediaType === "tv"
                  ? "bg-[#F20D25] text-white"
                  : "text-[#A1A1AA] hover:text-white"
              )}
            >
              <Tv className="h-3.5 w-3.5" />
              <span>TV Shows</span>
            </button>
          </div>

          {/* Sort, Year, Rating Controls */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div className="inline-flex items-center gap-2 text-xs text-[#A1A1AA]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#F20D25]" />
              <span className="hidden sm:inline">Filters:</span>
            </div>

            <select
              aria-label="Sort by"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-[#262626] bg-[#191919] px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#F20D25] cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Release year"
              value={year ?? ""}
              onChange={(e) => {
                const val = e.target.value;
                setYear(val ? Number(val) : undefined);
                setPage(1);
              }}
              className="rounded-lg border border-[#262626] bg-[#191919] px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#F20D25] cursor-pointer"
            >
              <option value="">All Years</option>
              {YEAR_OPTIONS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>

            <select
              aria-label="Minimum rating"
              value={minRating}
              onChange={(e) => {
                setMinRating(Number(e.target.value));
                setPage(1);
              }}
              className="rounded-lg border border-[#262626] bg-[#191919] px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-[#F20D25] cursor-pointer"
            >
              {MIN_RATING_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#191919] hover:bg-[#262626] px-3 py-2 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Genre Multi-select Chips */}
        {genres && genres.length > 0 ? (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#262626]/70">
            {genres.map((genre) => {
              const isSelected = selectedGenres.includes(genre.id);
              return (
                <button
                  key={genre.id}
                  type="button"
                  onClick={() => toggleGenre(genre.id)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                    isSelected
                      ? "bg-[#F20D25] text-white"
                      : "bg-[#191919] border border-[#262626] text-[#A1A1AA] hover:text-white"
                  )}
                >
                  {genre.name}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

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
