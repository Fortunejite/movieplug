"use client";

import { useMemo } from "react";
import { useTrendingMovies } from "@/hooks/queries/use-trending";
import { usePopularMovies } from "@/hooks/queries/use-popular-movies";
import {
  useTopRatedMovies,
  useUpcomingMovies,
} from "@/hooks/queries/use-now-playing";
import { usePopularTvShows } from "@/hooks/queries/use-tv-shows";
import type {
  MediaCardItem,
  TmdbMovie,
  TmdbTvShow,
} from "@/services/tmdb/types";
import { MovieCarousel } from "@/components/movies/movie-carousel";
import { HeroSection } from "./hero-section";

function mapMoviesToCards(movies?: TmdbMovie[]): MediaCardItem[] {
  if (!movies) return [];
  return movies.map((movie) => ({
    id: movie.id,
    mediaType: "movie",
    title: movie.title,
    posterPath: movie.poster_path,
    backdropPath: movie.backdrop_path,
    releaseDate: movie.release_date,
    voteAverage: movie.vote_average,
    overview: movie.overview,
  }));
}

function mapTvShowsToCards(shows?: TmdbTvShow[]): MediaCardItem[] {
  if (!shows) return [];
  return shows.map((show) => ({
    id: show.id,
    mediaType: "tv",
    title: show.name,
    posterPath: show.poster_path,
    backdropPath: show.backdrop_path,
    releaseDate: show.first_air_date,
    voteAverage: show.vote_average,
    overview: show.overview,
  }));
}

export function HomeContent() {
  const trending = useTrendingMovies(1);
  const popularMovies = usePopularMovies(1);
  const popularTv = usePopularTvShows(1);
  const topRatedMovies = useTopRatedMovies(1);
  const upcomingMovies = useUpcomingMovies(1);

  const trendingItems = useMemo(
    () => mapMoviesToCards(trending.data?.results),
    [trending.data]
  );
  const popularMovieItems = useMemo(
    () => mapMoviesToCards(popularMovies.data?.results),
    [popularMovies.data]
  );
  const popularTvItems = useMemo(
    () => mapTvShowsToCards(popularTv.data?.results),
    [popularTv.data]
  );
  const topRatedItems = useMemo(
    () => mapMoviesToCards(topRatedMovies.data?.results),
    [topRatedMovies.data]
  );
  const upcomingItems = useMemo(
    () => mapMoviesToCards(upcomingMovies.data?.results),
    [upcomingMovies.data]
  );

  return (
    <main className="flex-1">
      <HeroSection />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 mt-8 sm:mt-10 space-y-12 sm:space-y-16">
        <MovieCarousel
          title="Trending Now"
          subtitle="Most watched films across the globe this week"
          viewAllHref="/discover"
          items={trendingItems}
          isLoading={trending.isLoading}
          isError={trending.isError}
          error={trending.error}
          onRetry={() => trending.refetch()}
        />

        <MovieCarousel
          title="Popular Movies"
          subtitle="Audience favorites lighting up screens right now"
          viewAllHref="/movies?category=popular"
          items={popularMovieItems}
          isLoading={popularMovies.isLoading}
          isError={popularMovies.isError}
          error={popularMovies.error}
          onRetry={() => popularMovies.refetch()}
        />

        <MovieCarousel
          title="Popular TV Shows"
          subtitle="Binge-worthy series everyone is talking about"
          viewAllHref="/tv?category=popular"
          items={popularTvItems}
          isLoading={popularTv.isLoading}
          isError={popularTv.isError}
          error={popularTv.error}
          onRetry={() => popularTv.refetch()}
        />

        <MovieCarousel
          title="Critically Acclaimed"
          subtitle="Highest-rated cinema classics and modern masterpieces"
          viewAllHref="/movies?category=top-rated"
          items={topRatedItems}
          isLoading={topRatedMovies.isLoading}
          isError={topRatedMovies.isError}
          error={topRatedMovies.error}
          onRetry={() => topRatedMovies.refetch()}
        />

        <MovieCarousel
          title="Coming Soon"
          subtitle="Upcoming theatrical and streaming premieres to watch for"
          viewAllHref="/movies?category=upcoming"
          items={upcomingItems}
          isLoading={upcomingMovies.isLoading}
          isError={upcomingMovies.isError}
          error={upcomingMovies.error}
          onRetry={() => upcomingMovies.refetch()}
          showFullDate
        />
      </div>
    </main>
  );
}
