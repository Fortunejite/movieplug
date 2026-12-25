import { useQuery } from "@tanstack/react-query";
import { movieService } from "@/services/tmdb/movie.service";
import { tvService } from "@/services/tmdb/tv.service";
import type { TmdbDiscoverParams } from "@/services/tmdb/types";
import { tmdbQueryKeys } from "./query-keys";

export function useDiscoverMovies(
  params: TmdbDiscoverParams,
  enabled = true
) {
  return useQuery({
    queryKey: tmdbQueryKeys.discoverMovies(params as Record<string, unknown>),
    queryFn: () => movieService.discover(params),
    enabled,
    staleTime: 1000 * 60 * 10,
  });
}

export function useDiscoverTvShows(
  params: TmdbDiscoverParams,
  enabled = true
) {
  return useQuery({
    queryKey: tmdbQueryKeys.discoverTv(params as Record<string, unknown>),
    queryFn: () => tvService.discover(params),
    enabled,
    staleTime: 1000 * 60 * 10,
  });
}
