"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, Info, Play } from "lucide-react";
import { useTrendingMovies } from "@/hooks/queries/use-trending";
import {
  useMovieDetails,
  useMovieImages,
  useMovieVideos,
} from "@/hooks/queries/use-movie-details";
import {
  formatReleaseYear,
  formatRuntime,
  getTmdbBackdropUrl,
  getTmdbLogoUrl,
  truncateText,
} from "@/lib/utils";
import { HeroSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { TrailerModal } from "@/components/shared/trailer-modal";
import { MovieRating } from "@/components/movies/movie-rating";

export function HeroSection() {
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const {
    data: trendingData,
    isLoading: isTrendingLoading,
    isError: isTrendingError,
    error: trendingError,
    refetch: refetchTrending,
  } = useTrendingMovies(1);

  const featuredMovie = useMemo(() => {
    const results = trendingData?.results ?? [];
    return results.find((m) => Boolean(m.backdrop_path)) ?? results[0] ?? null;
  }, [trendingData]);

  const { data: movieDetails } = useMovieDetails(featuredMovie?.id);
  const { data: imagesData } = useMovieImages(featuredMovie?.id);
  const { data: videosData, isLoading: isVideosLoading } = useMovieVideos(
    featuredMovie?.id
  );

  const logoUrl = useMemo(() => {
    const logos = imagesData?.logos ?? [];
    if (logos.length === 0) return null;

    const preferred =
      logos.find((l) => l.iso_639_1 === "en") ??
      logos.find((l) => l.iso_639_1 === null) ??
      logos[0];

    return getTmdbLogoUrl(preferred?.file_path, "w500");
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

  if (isTrendingLoading) {
    return <HeroSkeleton />;
  }

  if (isTrendingError || !featuredMovie) {
    return (
      <section className="relative w-full py-12 px-4 sm:px-8 lg:px-12 max-w-[1440px] mx-auto">
        <ErrorState
          error={trendingError}
          title="Featured movie unavailable"
          onRetry={() => refetchTrending()}
        />
      </section>
    );
  }

  const backdropUrl = getTmdbBackdropUrl(
    featuredMovie.backdrop_path,
    "original"
  );
  const runtime = formatRuntime(movieDetails?.runtime);
  const genres = movieDetails?.genres?.slice(0, 3) ?? [];
  const releaseYear = formatReleaseYear(featuredMovie.release_date);

  return (
    <>
      <section
        aria-label={`Featured: ${featuredMovie.title}`}
        className="relative w-full min-h-[calc(82vh-64px)] sm:min-h-[calc(84vh-72px)] lg:min-h-[calc(88vh-72px)] flex items-end overflow-hidden bg-[#080808]"
      >
        {/* Backdrop Image */}
        {backdropUrl ? (
          <Image
            src={backdropUrl}
            alt={`${featuredMovie.title} backdrop`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center sm:object-[center_22%] select-none"
          />
        ) : null}

        {/* Cinematic Gradient Overlays (left + bottom) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_65%_70%_at_bottom_left,#080808_0%,rgba(8,8,8,0.85)_40%,transparent_75%)]"
        />

        {/* Hero Editorial Content */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-10 sm:pt-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="max-w-2xl"
          >
            {/* Eyebrow */}
            <div className="mb-3 sm:mb-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F20D25]/15 border border-[#F20D25]/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#F20D25]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F20D25]" />
                Trending #1
              </span>
              {genres.map((genre) => (
                <span
                  key={genre.id}
                  className="rounded-full bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1 text-[11px] font-medium text-white/90"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {/* Movie Logo Artwork (with Bebas Neue title fallback) */}
            {logoUrl ? (
              <div className="mb-2">
                <h1 className="sr-only">{featuredMovie.title}</h1>
                <Image
                  src={logoUrl}
                  alt={featuredMovie.title}
                  width={460}
                  height={160}
                  priority
                  className="max-w-[260px] sm:max-w-[360px] lg:max-w-[440px] max-h-28 sm:max-h-36 w-auto h-auto object-contain object-left drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] select-none"
                />
              </div>
            ) : (
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[84px] leading-[0.94] tracking-wide text-white drop-shadow-sm">
                {featuredMovie.title}
              </h1>
            )}

            {/* Metadata Row */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#A1A1AA]">
              <MovieRating
                rating={featuredMovie.vote_average}
                variant="inline"
              />
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#A1A1AA]" />
                <span>{releaseYear}</span>
              </span>
              {runtime ? (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#A1A1AA]" />
                  <span>{runtime}</span>
                </span>
              ) : null}
            </div>

            {/* Overview */}
            {featuredMovie.overview ? (
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-200/90">
                {truncateText(featuredMovie.overview, 210)}
              </p>
            ) : null}

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setIsTrailerOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#F20D25] hover:bg-[#d90b20] active:scale-[0.98] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#F20D25]/25 transition-all cursor-pointer"
              >
                <Play className="h-4 w-4 fill-white" />
                <span>Watch</span>
              </button>

              <Link
                href={`/movies/${featuredMovie.id}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white/10 hover:bg-white/15 active:scale-[0.98] backdrop-blur-md border border-white/15 px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-all"
              >
                <Info className="h-4 w-4" />
                <span>More Info</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        title={featuredMovie.title}
        youtubeKey={trailerKey}
        isLoading={isVideosLoading}
      />
    </>
  );
}
