import { useQuery } from "@tanstack/react-query";
import { movieService } from "@/services/tmdb/movie.service";
import { tmdbQueryKeys } from "./query-keys";

export function usePopularMovies(page = 1) {
  return useQuery({
    queryKey: tmdbQueryKeys.popularMovies(page),
    queryFn: () => movieService.getPopular(page),
    staleTime: 1000 * 60 * 10,
  });
}
