import { apiClient } from "@/lib/axios";
import type {
  TmdbGenre,
  TmdbGenreListResponse,
  TmdbMultiSearchItem,
  TmdbPaginatedResponse,
} from "./types";

export const genreService = {
  async getMovieGenres(): Promise<TmdbGenre[]> {
    const { data } = await apiClient.get<TmdbGenreListResponse>(
      "/genre/movie/list"
    );
    return data.genres;
  },

  async getTvGenres(): Promise<TmdbGenre[]> {
    const { data } = await apiClient.get<TmdbGenreListResponse>(
      "/genre/tv/list"
    );
    return data.genres;
  },

  async searchMulti(
    query: string,
    page = 1
  ): Promise<TmdbPaginatedResponse<TmdbMultiSearchItem>> {
    const { data } = await apiClient.get<
      TmdbPaginatedResponse<TmdbMultiSearchItem>
    >("/search/multi", {
      params: { query, page, include_adult: false },
    });
    return data;
  },
};
