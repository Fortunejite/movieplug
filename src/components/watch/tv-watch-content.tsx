"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  Play,
  Tv,
} from "lucide-react";
import {
  useRecommendedTvShows,
  useSimilarTvShows,
  useTvDetails,
  useTvSeasonDetails,
} from "@/hooks/queries/use-tv-shows";
import {
  cn,
  formatRuntime,
  getTmdbBackdropUrl,
} from "@/lib/utils";
import { getVidRiftTvUrl } from "@/lib/vidrift";
import type { MediaCardItem, TmdbTvShow } from "@/services/tmdb/types";
import { VidRiftPlayer } from "./vidrift-player";
import { MovieRating } from "@/components/movies/movie-rating";
import { MovieCarousel } from "@/components/movies/movie-carousel";
import {
  CarouselSkeleton,
  SkeletonBlock,
} from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";

interface TvWatchContentProps {
  tvId: number;
}

function mapTvShowsToCards(shows?: TmdbTvShow[]): MediaCardItem[] {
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

export function TvWatchContent({ tvId }: TvWatchContentProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const isValidId = Number.isInteger(tvId) && tvId > 0;
  const detailsQuery = useTvDetails(isValidId ? tvId : undefined);

  const seasons = useMemo(() => {
    const raw = detailsQuery.data?.seasons ?? [];
    const regular = raw.filter((s) => s.season_number >= 1);
    return regular.length > 0 ? regular : raw;
  }, [detailsQuery.data]);

  const parsedSeason = Number(searchParams.get("season"));
  const activeSeason =
    Number.isInteger(parsedSeason) && parsedSeason >= 0
      ? parsedSeason
      : (seasons[0]?.season_number ?? 1);

  const parsedEpisode = Number(searchParams.get("episode"));
  const activeEpisode =
    Number.isInteger(parsedEpisode) && parsedEpisode >= 1 ? parsedEpisode : 1;

  const seasonQuery = useTvSeasonDetails(
    isValidId ? tvId : undefined,
    activeSeason
  );
  const recommendedQuery = useRecommendedTvShows(
    isValidId ? tvId : undefined
  );
  const similarQuery = useSimilarTvShows(isValidId ? tvId : undefined);

  const episodes = seasonQuery.data?.episodes ?? [];
  const currentEpisode =
    episodes.find((ep) => ep.episode_number === activeEpisode) ?? episodes[0];

  const relatedItems = useMemo(() => {
    const recs = recommendedQuery.data?.results ?? [];
    if (recs.length > 0) return mapTvShowsToCards(recs);
    return mapTvShowsToCards(similarQuery.data?.results);
  }, [recommendedQuery.data, similarQuery.data]);

  const navigateToEpisode = (season: number, episode: number) => {
    router.push(`/tv/${tvId}/watch?season=${season}&episode=${episode}`, {
      scroll: false,
    });
  };

  if (!isValidId) {
    return (
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12">
        <ErrorState title="Invalid TV show ID" />
      </main>
    );
  }

  if (detailsQuery.isLoading) {
    return (
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-8 space-y-8">
        <SkeletonBlock className="h-6 w-48" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <SkeletonBlock className="lg:col-span-8 aspect-video w-full" />
          <SkeletonBlock className="lg:col-span-4 h-[420px] w-full" />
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
          title="Unable to load TV show"
          onRetry={() => detailsQuery.refetch()}
        />
      </main>
    );
  }

  const show = detailsQuery.data;
  const backdropUrl = getTmdbBackdropUrl(show.backdrop_path, "w1280");
  const episodeTitle = currentEpisode?.name
    ? `S${activeSeason}E${activeEpisode} · ${currentEpisode.name}`
    : `${show.name} · S${activeSeason}E${activeEpisode}`;

  const embedUrl = getVidRiftTvUrl(show.id, activeSeason, activeEpisode, {
    title: episodeTitle,
    poster: backdropUrl,
    autonext: true,
    autoskip: true,
  });

  const hasPrevEpisode = activeEpisode > 1;
  const hasNextEpisode =
    episodes.length > 0 &&
    activeEpisode < episodes[episodes.length - 1].episode_number;

  return (
    <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-6 sm:py-10 space-y-10 sm:space-y-14">
      {/* Theater Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/tv/${show.id}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-[#F20D25]" />
            <span>Back to Series Details</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#F20D25]/15 border border-[#F20D25]/40 px-3 py-1 text-xs font-semibold text-[#F20D25]">
              Season {activeSeason} • Episode {activeEpisode}
            </span>
            <MovieRating rating={show.vote_average} variant="inline" />
          </div>
        </div>

        {/* Player + Episode Selector Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: VidRift Player & Active Episode Info */}
          <div className="lg:col-span-8 space-y-4">
            <VidRiftPlayer
              src={embedUrl}
              title={episodeTitle}
              exitHref={`/tv/${show.id}`}
            />

            {/* Episode Controls & Synopsis */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl leading-none tracking-wide text-white">
                  {show.name}
                </h1>
                {currentEpisode ? (
                  <p className="mt-1 text-sm sm:text-base font-medium text-[#A1A1AA]">
                    E{currentEpisode.episode_number}: {currentEpisode.name}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!hasPrevEpisode}
                  onClick={() =>
                    navigateToEpisode(activeSeason, activeEpisode - 1)
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-[#262626] bg-[#111111] hover:bg-[#191919] px-3 py-2 text-xs font-medium text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev Ep</span>
                </button>
                <button
                  type="button"
                  disabled={!hasNextEpisode}
                  onClick={() =>
                    navigateToEpisode(activeSeason, activeEpisode + 1)
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F20D25] hover:bg-[#d90b20] px-3 py-2 text-xs font-semibold text-white disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <span>Next Ep</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {currentEpisode?.overview || show.overview ? (
              <p className="text-sm leading-relaxed text-zinc-300">
                {currentEpisode?.overview || show.overview}
              </p>
            ) : null}
          </div>

          {/* Right: Season & Episode Picker */}
          <aside className="lg:col-span-4 rounded-xl border border-[#262626] bg-[#111111] overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-[#262626] px-4 py-3.5">
              <div className="flex items-center gap-2">
                <Tv className="h-4 w-4 text-[#F20D25]" />
                <span className="text-sm font-semibold text-white">
                  Episodes
                </span>
              </div>

              {seasons.length > 0 ? (
                <select
                  aria-label="Select season"
                  value={activeSeason}
                  onChange={(e) =>
                    navigateToEpisode(Number(e.target.value), 1)
                  }
                  className="rounded-lg border border-[#262626] bg-[#191919] px-2.5 py-1.5 text-xs font-medium text-white focus:outline-none focus:border-[#F20D25] cursor-pointer"
                >
                  {seasons.map((season) => (
                    <option key={season.id} value={season.season_number}>
                      {season.name || `Season ${season.season_number}`} (
                      {season.episode_count})
                    </option>
                  ))}
                </select>
              ) : null}
            </div>

            <div className="max-h-[460px] overflow-y-auto divide-y divide-[#262626]/60">
              {seasonQuery.isLoading ? (
                <div className="p-4 space-y-3">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <SkeletonBlock key={idx} className="h-16 w-full" />
                  ))}
                </div>
              ) : episodes.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#A1A1AA]">
                  No episodes found for Season {activeSeason}.
                </div>
              ) : (
                episodes.map((ep) => {
                  const isCurrent = ep.episode_number === activeEpisode;
                  const stillUrl = getTmdbBackdropUrl(ep.still_path, "w300");
                  const epRuntime = formatRuntime(ep.runtime);

                  return (
                    <button
                      key={ep.id}
                      type="button"
                      onClick={() =>
                        navigateToEpisode(activeSeason, ep.episode_number)
                      }
                      className={cn(
                        "flex w-full items-center gap-3 p-3 text-left transition-colors cursor-pointer",
                        isCurrent
                          ? "bg-[#F20D25]/15 border-l-2 border-[#F20D25]"
                          : "hover:bg-[#191919]"
                      )}
                    >
                      <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-md bg-[#191919] border border-[#262626]">
                        {stillUrl ? (
                          <Image
                            src={stillUrl}
                            alt={ep.name}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#A1A1AA]">
                            <Play className="h-4 w-4" />
                          </div>
                        )}
                        {isCurrent ? (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                            <Play className="h-4 w-4 fill-[#F20D25] text-[#F20D25]" />
                          </div>
                        ) : null}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p
                          className={cn(
                            "truncate text-xs sm:text-sm font-medium",
                            isCurrent ? "text-white" : "text-zinc-200"
                          )}
                        >
                          {ep.episode_number}. {ep.name}
                        </p>
                        {epRuntime ? (
                          <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#A1A1AA]">
                            <Clock className="h-3 w-3" />
                            <span>{epRuntime}</span>
                          </p>
                        ) : null}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Recommendations */}
      <MovieCarousel
        title="More Like This"
        subtitle="Recommended series based on this show"
        items={relatedItems}
        isLoading={recommendedQuery.isLoading && similarQuery.isLoading}
        isError={recommendedQuery.isError && similarQuery.isError}
        error={recommendedQuery.error}
        onRetry={() => recommendedQuery.refetch()}
      />
    </main>
  );
}
