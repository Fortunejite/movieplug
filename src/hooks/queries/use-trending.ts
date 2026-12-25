import { useQuery } from "@tanstack/react-query";
import { movieService } from "@/services/tmdb/movie.service";
import { tvService } from "@/services/tmdb/tv.service";
import { tmdbQueryKeys } from "./query-keys";

export function useTrendingMovies(page = 1) {
  return useQuery({
    queryKey: tmdbQueryKeys.trendingMovies(page),
    queryFn: () => movieService.getTrending(page),
    staleTime: 1000 * 60 * 10,
  });
}

export function useTrendingTvShows(page = 1) {
  return useQuery({
    queryKey: tmdbQueryKeys.trendingTv(page),
    queryFn: () => tvService.getTrending(page),
    staleTime: 1000 * 60 * 10,
  });
}
