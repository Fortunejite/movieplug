"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import {
  useMovieDetails,
  useRecommendedMovies,
  useSimilarMovies,
} from "@/hooks/queries/use-movie-details";
import {
  formatReleaseYear,
  formatRuntime,
  getTmdbBackdropUrl,
} from "@/lib/utils";
import { getVidRiftMovieUrl } from "@/lib/vidrift";
import type { MediaCardItem, TmdbMovie } from "@/services/tmdb/types";
import { VidRiftPlayer } from "./vidrift-player";
import { MovieRating } from "@/components/movies/movie-rating";
import { MovieCarousel } from "@/components/movies/movie-carousel";
import {
  CarouselSkeleton,
  SkeletonBlock,
} from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";

interface MovieWatchContentProps {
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

export function MovieWatchContent({ movieId }: MovieWatchContentProps) {
  const isValidId = Number.isInteger(movieId) && movieId > 0;
  const detailsQuery = useMovieDetails(isValidId ? movieId : undefined);
  const recommendedQuery = useRecommendedMovies(
    isValidId ? movieId : undefined
  );
  const similarQuery = useSimilarMovies(isValidId ? movieId : undefined);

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
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-8 space-y-8">
        <SkeletonBlock className="h-6 w-48" />
        <SkeletonBlock className="aspect-video w-full" />
        <SkeletonBlock className="h-24 w-full max-w-3xl" />
        <CarouselSkeleton count={6} />
      </main>
    );
  }

  if (detailsQuery.isError || !detailsQuery.data) {
    return (
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12">
        <ErrorState
          error={detailsQuery.error}
          title="Unable to load movie"
          onRetry={() => detailsQuery.refetch()}
        />
      </main>
    );
  }

  const movie = detailsQuery.data;
  const backdropUrl = getTmdbBackdropUrl(movie.backdrop_path, "w1280");
  const runtime = formatRuntime(movie.runtime);
  const releaseYear = formatReleaseYear(movie.release_date);
  const embedUrl = getVidRiftMovieUrl(movie.id, {
    title: movie.title,
    poster: backdropUrl,
  });

  return (
    <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-6 sm:py-10 space-y-10 sm:space-y-14">
      {/* Theater Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/movies/${movie.id}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-[#F20D25]" />
            <span>Back to Movie Details</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#A1A1AA]">
            <MovieRating rating={movie.vote_average} variant="inline" />
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>{releaseYear}</span>
            </span>
            {runtime ? (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                <span>{runtime}</span>
              </span>
            ) : null}
          </div>
        </div>

        {/* VidRift Player */}
        <VidRiftPlayer
          src={embedUrl}
          title={movie.title}
          exitHref={`/movies/${movie.id}`}
        />

        {/* Title & Synopsis */}
        <div className="pt-2 space-y-3 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-none tracking-wide text-white">
              {movie.title}
            </h1>
          </div>

          {movie.genres.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="rounded-full bg-[#111111] border border-[#262626] px-3 py-1 text-xs font-medium text-[#A1A1AA]"
                >
                  {genre.name}
                </span>
              ))}
            </div>
          ) : null}

          {movie.overview ? (
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              {movie.overview}
            </p>
          ) : null}
        </div>
      </div>

      {/* Recommendations */}
      <MovieCarousel
        title="More Like This"
        subtitle="Continue discovering similar films"
        items={relatedItems}
        isLoading={recommendedQuery.isLoading && similarQuery.isLoading}
        isError={recommendedQuery.isError && similarQuery.isError}
        error={recommendedQuery.error}
        onRetry={() => recommendedQuery.refetch()}
      />
    </main>
  );
}
