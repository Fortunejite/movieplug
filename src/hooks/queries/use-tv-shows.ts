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

export function useTvDetails(tvId?: number) {
  return useQuery({
    queryKey: tmdbQueryKeys.tvDetails(tvId ?? 0),
    queryFn: () => tvService.getDetails(tvId!),
    enabled: Boolean(tvId),
    staleTime: 1000 * 60 * 15,
  });
}

export function useTvVideos(tvId?: number) {
  return useQuery({
    queryKey: tmdbQueryKeys.tvVideos(tvId ?? 0),
    queryFn: () => tvService.getVideos(tvId!),
    enabled: Boolean(tvId),
    staleTime: 1000 * 60 * 15,
  });
}

export function useTvCredits(tvId?: number) {
  return useQuery({
    queryKey: tmdbQueryKeys.tvCredits(tvId ?? 0),
    queryFn: () => tvService.getCredits(tvId!),
    enabled: Boolean(tvId),
    staleTime: 1000 * 60 * 15,
  });
}

export function useTvImages(tvId?: number) {
  return useQuery({
    queryKey: tmdbQueryKeys.tvImages(tvId ?? 0),
    queryFn: () => tvService.getImages(tvId!),
    enabled: Boolean(tvId),
    staleTime: 1000 * 60 * 30,
  });
}

export function useSimilarTvShows(tvId?: number, page = 1) {
  return useQuery({
    queryKey: tmdbQueryKeys.similarTv(tvId ?? 0, page),
    queryFn: () => tvService.getSimilar(tvId!, page),
    enabled: Boolean(tvId),
    staleTime: 1000 * 60 * 15,
  });
}

export function useRecommendedTvShows(tvId?: number, page = 1) {
  return useQuery({
    queryKey: tmdbQueryKeys.recommendedTv(tvId ?? 0, page),
    queryFn: () => tvService.getRecommendations(tvId!, page),
    enabled: Boolean(tvId),
    staleTime: 1000 * 60 * 15,
  });
}

export function useTvSeasonDetails(tvId?: number, seasonNumber?: number) {
  return useQuery({
    queryKey: tmdbQueryKeys.tvSeason(tvId ?? 0, seasonNumber ?? 1),
    queryFn: () => tvService.getSeasonDetails(tvId!, seasonNumber!),
    enabled: Boolean(tvId) && typeof seasonNumber === "number" && seasonNumber >= 0,
    staleTime: 1000 * 60 * 15,
  });
}
