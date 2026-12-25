import { useQuery } from "@tanstack/react-query";
import { movieService } from "@/services/tmdb/movie.service";
import { tmdbQueryKeys } from "./query-keys";

export function useMovieDetails(movieId?: number) {
  return useQuery({
    queryKey: tmdbQueryKeys.movieDetails(movieId ?? 0),
    queryFn: () => movieService.getDetails(movieId!),
    enabled: Boolean(movieId),
    staleTime: 1000 * 60 * 15,
  });
}

export function useMovieVideos(movieId?: number) {
  return useQuery({
    queryKey: tmdbQueryKeys.movieVideos(movieId ?? 0),
    queryFn: () => movieService.getVideos(movieId!),
    enabled: Boolean(movieId),
    staleTime: 1000 * 60 * 15,
  });
}

export function useMovieCredits(movieId?: number) {
  return useQuery({
    queryKey: tmdbQueryKeys.movieCredits(movieId ?? 0),
    queryFn: () => movieService.getCredits(movieId!),
    enabled: Boolean(movieId),
    staleTime: 1000 * 60 * 15,
  });
}
