"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Film, Info, Play } from "lucide-react";
import {
  useTrendingMovies,
  useTrendingTvShows,
} from "@/hooks/queries/use-trending";
import {
  useMovieImages,
  useMovieVideos,
} from "@/hooks/queries/use-movie-details";
import { useTvImages, useTvVideos } from "@/hooks/queries/use-tv-shows";
import { useMovieGenres, useTvGenres } from "@/hooks/queries/use-genres";
import {
  cn,
  formatReleaseYear,
  getTmdbBackdropUrl,
  getTmdbLogoUrl,
  getTmdbPosterUrl,
  truncateText,
} from "@/lib/utils";
import { HeroSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { TrailerModal } from "@/components/shared/trailer-modal";
import { MovieRating } from "@/components/movies/movie-rating";

interface HeroSlide {
  id: number;
  mediaType: "movie" | "tv";
  title: string;
  overview: string;
  backdropPath: string | null;
  posterPath: string | null;
  releaseDate: string;
  voteAverage: number;
  popularity: number;
  genreIds: number[];
}

const AUTOPLAY_INTERVAL_MS = 7000;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const trendingMovies = useTrendingMovies(1);
  const trendingTv = useTrendingTvShows(1);
  const movieGenresQuery = useMovieGenres();
  const tvGenresQuery = useTvGenres();

  const slides: HeroSlide[] = useMemo(() => {
    const movies = (trendingMovies.data?.results ?? [])
      .filter((m) => Boolean(m.backdrop_path))
      .map((m) => ({
        id: m.id,
        mediaType: "movie" as const,
        title: m.title,
        overview: m.overview,
        backdropPath: m.backdrop_path,
        posterPath: m.poster_path,
        releaseDate: m.release_date,
        voteAverage: m.vote_average,
        popularity: m.popularity,
        genreIds: m.genre_ids,
      }));

    const shows = (trendingTv.data?.results ?? [])
      .filter((s) => Boolean(s.backdrop_path))
      .map((s) => ({
        id: s.id,
        mediaType: "tv" as const,
        title: s.name,
        overview: s.overview,
        backdropPath: s.backdrop_path,
        posterPath: s.poster_path,
        releaseDate: s.first_air_date,
        voteAverage: s.vote_average,
        popularity: s.popularity,
        genreIds: s.genre_ids,
      }));

    return [...movies, ...shows]
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 10);
  }, [trendingMovies.data, trendingTv.data]);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;
  const activeSlide = slides[safeIndex] ?? null;

  const isMovie = activeSlide?.mediaType === "movie";
  const isTv = activeSlide?.mediaType === "tv";

  const movieImages = useMovieImages(isMovie ? activeSlide.id : undefined);
  const tvImages = useTvImages(isTv ? activeSlide.id : undefined);
  const movieVideos = useMovieVideos(isMovie ? activeSlide.id : undefined);
  const tvVideos = useTvVideos(isTv ? activeSlide.id : undefined);

  const imagesData = isMovie ? movieImages.data : tvImages.data;
  const videosData = isMovie ? movieVideos.data : tvVideos.data;
  const isVideosLoading = isMovie
    ? movieVideos.isLoading
    : tvVideos.isLoading;

  const logoUrl = useMemo(() => {
    const logos = imagesData?.logos ?? [];
    if (logos.length === 0) return null;

    const preferred =
      logos.find((l) => l.iso_639_1 === "en") ??
      logos.find((l) => l.iso_639_1 === null) ??
      logos[0];

    return getTmdbLogoUrl(preferred?.file_path, "w500");
  }, [imagesData]);

  const textlessPosterUrl = useMemo(() => {
    const posters = imagesData?.posters ?? [];
    const textless = posters.find((p) => p.iso_639_1 === null);
    return getTmdbPosterUrl(textless?.file_path, "w780");
  }, [imagesData]);

  const textlessBackdropUrl = useMemo(() => {
    const backdrops = imagesData?.backdrops ?? [];
    const textless = backdrops.find((b) => b.iso_639_1 === null);
    return getTmdbBackdropUrl(textless?.file_path, "original");
  }, [imagesData]);

  const trailerKey = useMemo(() => {
    const videos = videosData?.results ?? [];
    const youtubeVideos = videos.filter((v) => v.site === "YouTube");
    const officialTrailer =
      youtubeVideos.find((v) => v.type === "Trailer" && v.official) ??
      youtubeVideos.find((v) => v.type === "Trailer") ??
      youtubeVideos.find((v) => v.type === "Teaser") ??
      youtubeVideos[0];

    return officialTrailer?.key ?? null;
  }, [videosData]);

  const genreNames = useMemo(() => {
    if (!activeSlide) return [];
    const source = isMovie ? movieGenresQuery.data : tvGenresQuery.data;
    if (!source) return [];
    const map = new Map(source.map((g) => [g.id, g.name]));
    return activeSlide.genreIds
      .map((id) => map.get(id))
      .filter((name): name is string => Boolean(name))
      .slice(0, 2);
  }, [activeSlide, isMovie, movieGenresQuery.data, tvGenresQuery.data]);

  const goToNext = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goToPrev = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1 || isPaused || isTrailerOpen) return;
    const timer = setInterval(goToNext, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [slides.length, isPaused, isTrailerOpen, goToNext]);

  if (trendingMovies.isLoading && trendingTv.isLoading) {
    return <HeroSkeleton />;
  }

  if (
    (trendingMovies.isError && trendingTv.isError) ||
    !activeSlide
  ) {
    return (
      <section className="relative w-full py-12 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto">
        <ErrorState
          error={trendingMovies.error ?? trendingTv.error}
          title="Featured titles unavailable"
          onRetry={() => {
            trendingMovies.refetch();
            trendingTv.refetch();
          }}
        />
      </section>
    );
  }

  const backdropUrl =
    textlessBackdropUrl ??
    getTmdbBackdropUrl(activeSlide.backdropPath, "original");
  const mobileImageUrl = textlessPosterUrl ?? backdropUrl;
  const releaseYear = formatReleaseYear(activeSlide.releaseDate);
  const mediaLabel = activeSlide.mediaType === "tv" ? "TV Show" : "Movie";
  const detailsHref =
    activeSlide.mediaType === "tv"
      ? `/tv/${activeSlide.id}`
      : `/movies/${activeSlide.id}`;
  const watchHref =
    activeSlide.mediaType === "tv"
      ? `/tv/${activeSlide.id}/watch?season=1&episode=1`
      : `/movies/${activeSlide.id}/watch`;

  return (
    <>
      <section
        aria-label={`Featured: ${activeSlide.title}`}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full h-[calc(100dvh-64px)] sm:h-[calc(100dvh-72px)] min-h-[520px] flex items-end overflow-hidden bg-[#080808]"
      >
        {/* Animated Backdrop */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeSlide.mediaType}-${activeSlide.id}-backdrop`}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="absolute inset-0"
          >
            {mobileImageUrl ? (
              <Image
                src={mobileImageUrl}
                alt={`${activeSlide.title} poster`}
                fill
                priority
                sizes="100vw"
                className="sm:hidden object-cover object-top select-none"
              />
            ) : null}
            {backdropUrl ? (
              <Image
                src={backdropUrl}
                alt={`${activeSlide.title} backdrop`}
                fill
                priority
                sizes="100vw"
                className="hidden sm:block object-cover object-center sm:object-[center_22%] select-none"
              />
            ) : null}
          </motion.div>
        </AnimatePresence>

        {/* Cinematic Gradient Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0
            bg-[radial-gradient(ellipse_100%_100%_at_bottom,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.65)_38%,rgba(0,0,0,0.22)_68%,transparent_100%)]
            md:bg-[radial-gradient(ellipse_100%_100%_at_bottom_left,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.65)_38%,rgba(0,0,0,0.22)_68%,transparent_100%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#080808] to-transparent"
        />

        {/* Hero Editorial Content */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-12 sm:pb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeSlide.mediaType}-${activeSlide.id}-content`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="w-full max-w-2xl mx-auto sm:mx-0 text-center sm:text-left flex flex-col items-center sm:items-start"
              >
                {/* Movie / TV Logo Artwork (with Bebas Neue title fallback) */}
                {logoUrl ? (
                  <div className="mb-3 flex justify-center sm:justify-start w-full">
                    <h1 className="sr-only">{activeSlide.title}</h1>
                    <Image
                      src={logoUrl}
                      alt={activeSlide.title}
                      width={460}
                      height={160}
                      priority
                      className="max-w-[260px] sm:max-w-[360px] lg:max-w-[440px] max-h-28 sm:max-h-36 w-auto h-auto object-contain object-center sm:object-left mx-auto sm:mx-0 drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] select-none"
                    />
                  </div>
                ) : (
                  <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[84px] leading-[0.94] tracking-wide text-white drop-shadow-sm">
                    {activeSlide.title}
                  </h1>
                )}

                {/* Metadata Row: rating • year • movie/tv • 1 genre on mobile, max 2 on sm+ */}
                <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1.5 text-sm text-zinc-200">
                  <MovieRating
                    rating={activeSlide.voteAverage}
                    variant="inline"
                  />
                  <span aria-hidden="true" className="text-[#A1A1AA]">
                    •
                  </span>
                  <span>{releaseYear}</span>
                  <span aria-hidden="true" className="text-[#A1A1AA]">
                    •
                  </span>
                  <span className="font-medium text-white">{mediaLabel}</span>
                  {genreNames.length > 0 ? (
                    <>
                      <span aria-hidden="true" className="text-[#A1A1AA]">
                        •
                      </span>
                      <span className="text-white">
                        {genreNames[0]}
                        {genreNames[1] ? (
                          <span className="hidden sm:inline">
                            , {genreNames[1]}
                          </span>
                        ) : null}
                      </span>
                    </>
                  ) : null}
                </div>

                {/* Overview (hidden on mobile) */}
                {activeSlide.overview ? (
                  <p className="hidden sm:block mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-200/90">
                    {truncateText(activeSlide.overview, 200)}
                  </p>
                ) : null}

                {/* Primary & Secondary CTAs */}
                <div className="mt-6 sm:mt-7 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  <Link
                    href={watchHref}
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#F20D25] hover:bg-[#d90b20] active:scale-[0.98] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#F20D25]/25 transition-all"
                  >
                    <Play className="h-4 w-4 fill-white" />
                    <span>Watch Now</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setIsTrailerOpen(true)}
                    className="hidden sm:inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 active:scale-[0.98] backdrop-blur-md border border-white/15 px-5 py-3.5 text-sm sm:text-base font-semibold text-white transition-all cursor-pointer"
                  >
                    <Film className="h-4 w-4" />
                    <span>Trailer</span>
                  </button>

                  <Link
                    href={detailsHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 active:scale-[0.98] backdrop-blur-md border border-white/15 px-5 py-3.5 text-sm sm:text-base font-semibold text-white transition-all"
                  >
                    <Info className="h-4 w-4" />
                    <span>More Info</span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Top 10 Carousel Controls (dots visible on all screens, arrows hidden on mobile) */}
            {slides.length > 1 ? (
              <div className="flex items-center gap-4 self-center sm:self-start md:self-end">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured titles">
                  {slides.map((slide, idx) => {
                    const isActive = idx === safeIndex;
                    return (
                      <button
                        key={`${slide.mediaType}-${slide.id}-dot`}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show ${idx + 1}: ${slide.title}`}
                        onClick={() => setActiveIndex(idx)}
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                          isActive
                            ? "w-7 bg-[#F20D25]"
                            : "w-2 bg-white/30 hover:bg-white/60"
                        )}
                      />
                    );
                  })}
                </div>

                <div className="hidden sm:flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goToPrev}
                    aria-label="Previous featured title"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white hover:bg-[#F20D25] hover:border-[#F20D25] backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next featured title"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white hover:bg-[#F20D25] hover:border-[#F20D25] backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        title={activeSlide.title}
        youtubeKey={trailerKey}
        isLoading={isVideosLoading}
      />
    </>
  );
}
