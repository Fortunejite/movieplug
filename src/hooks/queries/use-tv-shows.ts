import { useQuery } from "@tanstack/react-query";
import { tvService } from "@/services/tmdb/tv.service";
import { tmdbQueryKeys } from "./query-keys";

export function usePopularTvShows(page = 1) {
  return useQuery({
    queryKey: tmdbQueryKeys.popularTv(page),
    queryFn: () => tvService.getPopular(page),
    staleTime: 1000 * 60 * 10,
  });
}

export function useTopRatedTvShows(page = 1) {
  return useQuery({
    queryKey: tmdbQueryKeys.topRatedTv(page),
    queryFn: () => tvService.getTopRated(page),
    staleTime: 1000 * 60 * 15,
  });
}

export function useOnTheAirTvShows(page = 1) {
  return useQuery({
    queryKey: tmdbQueryKeys.onTheAirTv(page),
    queryFn: () => tvService.getOnTheAir(page),
    staleTime: 1000 * 60 * 10,
  });
}
