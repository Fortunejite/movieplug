import { apiClient } from "@/lib/axios";
import type {
  TmdbCreditsResponse,
  TmdbMovie,
  TmdbMovieDetails,
  TmdbPaginatedResponse,
  TmdbVideosResponse,
} from "./types";

export const movieService = {
  async getTrending(page = 1): Promise<TmdbPaginatedResponse<TmdbMovie>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbMovie>>(
      "/trending/movie/week",
      { params: { page } }
    );
    return data;
  },

  async getPopular(page = 1): Promise<TmdbPaginatedResponse<TmdbMovie>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbMovie>>(
      "/movie/popular",
      { params: { page } }
    );
    return data;
  },

  async getNowPlaying(page = 1): Promise<TmdbPaginatedResponse<TmdbMovie>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbMovie>>(
      "/movie/now_playing",
      { params: { page } }
    );
    return data;
  },

  async getTopRated(page = 1): Promise<TmdbPaginatedResponse<TmdbMovie>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbMovie>>(
      "/movie/top_rated",
      { params: { page } }
    );
    return data;
  },

  async getUpcoming(page = 1): Promise<TmdbPaginatedResponse<TmdbMovie>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbMovie>>(
      "/movie/upcoming",
      { params: { page } }
    );
    return data;
  },

  async getDetails(movieId: number): Promise<TmdbMovieDetails> {
    const { data } = await apiClient.get<TmdbMovieDetails>(
      `/movie/${movieId}`
    );
    return data;
  },

  async getVideos(movieId: number): Promise<TmdbVideosResponse> {
    const { data } = await apiClient.get<TmdbVideosResponse>(
      `/movie/${movieId}/videos`
    );
    return data;
  },

  async getCredits(movieId: number): Promise<TmdbCreditsResponse> {
    const { data } = await apiClient.get<TmdbCreditsResponse>(
      `/movie/${movieId}/credits`
    );
    return data;
  },

  async search(
    query: string,
    page = 1
  ): Promise<TmdbPaginatedResponse<TmdbMovie>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbMovie>>(
      "/search/movie",
      { params: { query, page, include_adult: false } }
    );
    return data;
  },
};
