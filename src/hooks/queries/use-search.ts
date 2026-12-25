import { useQuery } from "@tanstack/react-query";
import { genreService } from "@/services/tmdb/genre.service";
import { tmdbQueryKeys } from "./query-keys";

export function useMultiSearch(query: string, page = 1) {
  const trimmed = query.trim();
  return useQuery({
    queryKey: tmdbQueryKeys.search(trimmed, page),
    queryFn: () => genreService.searchMulti(trimmed, page),
    enabled: trimmed.length >= 2,
    staleTime: 1000 * 60 * 5,
  });
}
