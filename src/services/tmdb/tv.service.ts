import { apiClient } from "@/lib/axios";
import type { TmdbPaginatedResponse, TmdbTvShow } from "./types";

export const tvService = {
  async getTrending(page = 1): Promise<TmdbPaginatedResponse<TmdbTvShow>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbTvShow>>(
      "/trending/tv/week",
      { params: { page } }
    );
    return data;
  },

  async getPopular(page = 1): Promise<TmdbPaginatedResponse<TmdbTvShow>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbTvShow>>(
      "/tv/popular",
      { params: { page } }
    );
    return data;
  },

  async getTopRated(page = 1): Promise<TmdbPaginatedResponse<TmdbTvShow>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbTvShow>>(
      "/tv/top_rated",
      { params: { page } }
    );
    return data;
  },

  async getOnTheAir(page = 1): Promise<TmdbPaginatedResponse<TmdbTvShow>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbTvShow>>(
      "/tv/on_the_air",
      { params: { page } }
    );
    return data;
  },

  async search(
    query: string,
    page = 1
  ): Promise<TmdbPaginatedResponse<TmdbTvShow>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbTvShow>>(
      "/search/tv",
      { params: { query, page, include_adult: false } }
    );
    return data;
  },
};
