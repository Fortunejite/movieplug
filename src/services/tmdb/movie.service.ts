import { apiClient } from "@/lib/axios";
import type {
  TmdbCreditsResponse,
  TmdbDiscoverParams,
  TmdbImagesResponse,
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

  async getImages(movieId: number): Promise<TmdbImagesResponse> {
    const { data } = await apiClient.get<TmdbImagesResponse>(
      `/movie/${movieId}/images`,
      { params: { include_image_language: "en,null" } }
    );
    return data;
  },

  async getSimilar(
    movieId: number,
    page = 1
  ): Promise<TmdbPaginatedResponse<TmdbMovie>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbMovie>>(
      `/movie/${movieId}/similar`,
      { params: { page } }
    );
    return data;
  },

  async getRecommendations(
    movieId: number,
    page = 1
  ): Promise<TmdbPaginatedResponse<TmdbMovie>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbMovie>>(
      `/movie/${movieId}/recommendations`,
      { params: { page } }
    );
    return data;
  },

  async discover(
    params: TmdbDiscoverParams = {}
  ): Promise<TmdbPaginatedResponse<TmdbMovie>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbMovie>>(
      "/discover/movie",
      { params: { include_adult: false, ...params } }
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
