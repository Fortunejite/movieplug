import { useQuery } from "@tanstack/react-query";
import { genreService } from "@/services/tmdb/genre.service";
import { tmdbQueryKeys } from "./query-keys";

export function useMovieGenres() {
  return useQuery({
    queryKey: tmdbQueryKeys.movieGenres(),
    queryFn: () => genreService.getMovieGenres(),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });
}

export function useTvGenres() {
  return useQuery({
    queryKey: tmdbQueryKeys.tvGenres(),
    queryFn: () => genreService.getTvGenres(),
    staleTime: 1000 * 60 * 60 * 24,
  });
}
