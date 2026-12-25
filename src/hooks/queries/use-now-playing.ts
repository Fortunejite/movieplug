import { useQuery } from "@tanstack/react-query";
import { movieService } from "@/services/tmdb/movie.service";
import { tmdbQueryKeys } from "./query-keys";

export function useNowPlayingMovies(page = 1) {
  return useQuery({
    queryKey: tmdbQueryKeys.nowPlayingMovies(page),
    queryFn: () => movieService.getNowPlaying(page),
    staleTime: 1000 * 60 * 10,
  });
}

export function useTopRatedMovies(page = 1) {
  return useQuery({
    queryKey: tmdbQueryKeys.topRatedMovies(page),
    queryFn: () => movieService.getTopRated(page),
    staleTime: 1000 * 60 * 15,
  });
}

export function useUpcomingMovies(page = 1) {
  return useQuery({
    queryKey: tmdbQueryKeys.upcomingMovies(page),
    queryFn: () => movieService.getUpcoming(page),
    staleTime: 1000 * 60 * 15,
  });
}
