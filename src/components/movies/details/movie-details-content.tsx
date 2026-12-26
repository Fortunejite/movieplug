"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Film,
  Globe,
  Play,
  User,
} from "lucide-react";
import {
  useMovieCredits,
  useMovieDetails,
  useMovieImages,
  useMovieVideos,
  useRecommendedMovies,
  useSimilarMovies,
} from "@/hooks/queries/use-movie-details";
import {
  formatCurrency,
  formatReleaseDate,
  formatRuntime,
  getTmdbBackdropUrl,
  getTmdbLogoUrl,
  getTmdbProfileUrl,
} from "@/lib/utils";
import type { MediaCardItem, TmdbMovie } from "@/services/tmdb/types";
import { MoviePoster } from "@/components/movies/movie-poster";
import { MovieRating } from "@/components/movies/movie-rating";
import { MovieCarousel } from "@/components/movies/movie-carousel";
import { TrailerModal } from "@/components/shared/trailer-modal";
import { SectionHeader } from "@/components/shared/section-header";
import {
  CarouselSkeleton,
  SkeletonBlock,
} from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";

interface MovieDetailsContentProps {
  movieId: number;
}

function mapMoviesToCards(movies?: TmdbMovie[]): MediaCardItem[] {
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

export function MovieDetailsContent({ movieId }: MovieDetailsContentProps) {
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const isValidId = Number.isInteger(movieId) && movieId > 0;
  const detailsQuery = useMovieDetails(isValidId ? movieId : undefined);
  const imagesQuery = useMovieImages(isValidId ? movieId : undefined);
  const videosQuery = useMovieVideos(isValidId ? movieId : undefined);
  const creditsQuery = useMovieCredits(isValidId ? movieId : undefined);
  const recommendedQuery = useRecommendedMovies(
    isValidId ? movieId : undefined
  );
  const similarQuery = useSimilarMovies(isValidId ? movieId : undefined);

  const logoUrl = useMemo(() => {
    const logos = imagesQuery.data?.logos ?? [];
    if (logos.length === 0) return null;
    const preferred =
      logos.find((l) => l.iso_639_1 === "en") ??
      logos.find((l) => l.iso_639_1 === null) ??
      logos[0];
    return getTmdbLogoUrl(preferred?.file_path, "w500");
  }, [imagesQuery.data]);

  const trailerKey = useMemo(() => {
    const videos = videosQuery.data?.results ?? [];
    const yt = videos.filter((v) => v.site === "YouTube");
    const match =
      yt.find((v) => v.type === "Trailer" && v.official) ??
      yt.find((v) => v.type === "Trailer") ??
      yt.find((v) => v.type === "Teaser") ??
      yt[0];
    return match?.key ?? null;
  }, [videosQuery.data]);

  const directors = useMemo(() => {
    const crew = creditsQuery.data?.crew ?? [];
    return crew.filter((member) => member.job === "Director").slice(0, 3);
  }, [creditsQuery.data]);

  const writers = useMemo(() => {
    const crew = creditsQuery.data?.crew ?? [];
    return crew
      .filter(
        (member) =>
          member.job === "Screenplay" ||
          member.job === "Writer" ||
          member.job === "Story"
      )
      .slice(0, 3);
  }, [creditsQuery.data]);

  const topCast = useMemo(
    () => (creditsQuery.data?.cast ?? []).slice(0, 14),
    [creditsQuery.data]
  );

  const relatedItems = useMemo(() => {
    const recs = recommendedQuery.data?.results ?? [];
    if (recs.length > 0) return mapMoviesToCards(recs);
    return mapMoviesToCards(similarQuery.data?.results);
  }, [recommendedQuery.data, similarQuery.data]);

  if (!isValidId) {
    return (
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12">
        <ErrorState title="Invalid movie ID" />
      </main>
    );
  }

  if (detailsQuery.isLoading) {
    return (
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <SkeletonBlock className="md:col-span-4 lg:col-span-3 aspect-[2/3] w-full max-w-[280px]" />
          <div className="md:col-span-8 lg:col-span-9 space-y-4">
            <SkeletonBlock className="h-12 w-2/3" />
            <SkeletonBlock className="h-5 w-1/2" />
            <SkeletonBlock className="h-24 w-full max-w-2xl" />
            <SkeletonBlock className="h-12 w-40" />
          </div>
        </div>
        <CarouselSkeleton count={6} />
      </main>
    );
  }

  if (detailsQuery.isError || !detailsQuery.data) {
    return (
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12">
        <ErrorState
          error={detailsQuery.error}
          title="Unable to load movie details"
          onRetry={() => detailsQuery.refetch()}
        />
      </main>
    );
  }

  const movie = detailsQuery.data;
  const backdropUrl = getTmdbBackdropUrl(movie.backdrop_path, "original");
  const runtime = formatRuntime(movie.runtime);
  const budget = formatCurrency(movie.budget);
  const revenue = formatCurrency(movie.revenue);

  return (
    <>
      <main className="flex-1">
        {/* Cinematic Details Hero (positioned cleanly below sticky navbar) */}
        <section className="relative w-full overflow-hidden bg-[#080808] border-b border-[#262626]/70">
          {backdropUrl ? (
            <Image
              src={backdropUrl}
              alt={`${movie.title} backdrop`}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-45 select-none"
            />
          ) : null}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-[#080808]/50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16">
            <Link
              href="/movies"
              className="mb-6 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4 text-[#F20D25]" />
              <span>Back to Movies</span>
            </Link>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              {/* Poster */}
              <div className="md:col-span-4 lg:col-span-3 max-w-[260px] sm:max-w-[300px] md:max-w-none mx-auto md:mx-0 w-full">
                <MoviePoster
                  posterPath={movie.poster_path}
                  title={movie.title}
                  size="w780"
                  priority
                  className="shadow-2xl"
                />
              </div>

              {/* Details */}
              <div className="md:col-span-8 lg:col-span-9 space-y-5">
                {/* Genres & Status */}
                <div className="flex flex-wrap items-center gap-2">
                  {movie.status ? (
                    <span className="rounded-full bg-[#F20D25]/15 border border-[#F20D25]/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F20D25]">
                      {movie.status}
                    </span>
                  ) : null}
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="rounded-full bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1 text-xs font-medium text-white/90"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>

                {/* Title or Logo Artwork */}
                {logoUrl ? (
                  <div>
                    <h1 className="sr-only">{movie.title}</h1>
                    <Image
                      src={logoUrl}
                      alt={movie.title}
                      width={420}
                      height={140}
                      priority
                      className="max-w-[240px] sm:max-w-[340px] lg:max-w-[420px] max-h-24 sm:max-h-32 w-auto h-auto object-contain object-left drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)] select-none"
                    />
                  </div>
                ) : (
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-wide text-white">
                    {movie.title}
                  </h1>
                )}

                {movie.tagline ? (
                  <p className="text-sm sm:text-base italic text-[#A1A1AA]">
                    &ldquo;{movie.tagline}&rdquo;
                  </p>
                ) : null}

                {/* Metadata Row */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#A1A1AA]">
                  <MovieRating
                    rating={movie.vote_average}
                    variant="inline"
                  />
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    <span>{formatReleaseDate(movie.release_date)}</span>
                  </span>
                  {runtime ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      <span>{runtime}</span>
                    </span>
                  ) : null}
                  {movie.original_language ? (
                    <span className="inline-flex items-center gap-1.5 uppercase">
                      <Globe className="h-4 w-4" />
                      <span>{movie.original_language}</span>
                    </span>
                  ) : null}
                </div>

                {/* Overview */}
                {movie.overview ? (
                  <div className="space-y-1.5 max-w-3xl">
                    <h2 className="text-xs font-semibold uppercase tracking-widest text-[#A1A1AA]">
                      Overview
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-zinc-200">
                      {movie.overview}
                    </p>
                  </div>
                ) : null}

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={`/movies/${movie.id}/watch`}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-[#F20D25] hover:bg-[#d90b20] active:scale-[0.98] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#F20D25]/25 transition-all"
                  >
                    <Play className="h-4 w-4 fill-white" />
                    <span>Watch Now</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setIsTrailerOpen(true)}
                    className="inline-flex items-center gap-2.5 rounded-xl bg-white/10 hover:bg-white/15 active:scale-[0.98] backdrop-blur-md border border-white/15 px-6 py-3 text-sm sm:text-base font-semibold text-white transition-all cursor-pointer"
                  >
                    <Film className="h-4 w-4" />
                    <span>Watch Trailer</span>
                  </button>
                </div>

                {/* Crew & Financials */}
                {(directors.length > 0 ||
                  writers.length > 0 ||
                  budget ||
                  revenue) ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#262626]/80 max-w-3xl">
                    {directors.length > 0 ? (
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          Director
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-white">
                          {directors.map((d) => d.name).join(", ")}
                        </p>
                      </div>
                    ) : null}

                    {writers.length > 0 ? (
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          Writers
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-white">
                          {writers.map((w) => w.name).join(", ")}
                        </p>
                      </div>
                    ) : null}

                    {budget ? (
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          Budget
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-white">
                          {budget}
                        </p>
                      </div>
                    ) : null}

                    {revenue ? (
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          Box Office
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-white">
                          {revenue}
                        </p>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Cast & Related Sections */}
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 mt-10 sm:mt-14 space-y-12 sm:space-y-16">
          {topCast.length > 0 ? (
            <section>
              <SectionHeader
                title="Top Billed Cast"
                subtitle="Featured actors and characters"
              />
              <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
                {topCast.map((actor) => {
                  const profileUrl = getTmdbProfileUrl(
                    actor.profile_path,
                    "w185"
                  );
                  return (
                    <div
                      key={actor.id}
                      className="w-32 sm:w-36 shrink-0 rounded-xl border border-[#262626] bg-[#111111] overflow-hidden"
                    >
                      <div className="relative aspect-[3/4] w-full bg-[#191919]">
                        {profileUrl ? (
                          <Image
                            src={profileUrl}
                            alt={actor.name}
                            fill
                            sizes="144px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#A1A1AA]">
                            <User className="h-7 w-7" />
                          </div>
                        )}
                      </div>
                      <div className="p-2.5">
                        <p className="truncate text-xs sm:text-sm font-medium text-white">
                          {actor.name}
                        </p>
                        <p className="truncate text-[11px] text-[#A1A1AA]">
                          {actor.character}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}

          <MovieCarousel
            title="More Like This"
            subtitle="Recommended films based on this title"
            items={relatedItems}
            isLoading={recommendedQuery.isLoading && similarQuery.isLoading}
            isError={recommendedQuery.isError && similarQuery.isError}
            error={recommendedQuery.error}
            onRetry={() => recommendedQuery.refetch()}
          />
        </div>
      </main>

      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        title={movie.title}
        youtubeKey={trailerKey}
        isLoading={videosQuery.isLoading}
      />
    </>
  );
}
