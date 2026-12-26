import { apiClient } from "@/lib/axios";
import type {
  TmdbCreditsResponse,
  TmdbDiscoverParams,
  TmdbImagesResponse,
  TmdbPaginatedResponse,
  TmdbSeasonDetailsResponse,
  TmdbTvShow,
  TmdbTvShowDetails,
  TmdbVideosResponse,
} from "./types";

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

  async discover(
    params: TmdbDiscoverParams = {}
  ): Promise<TmdbPaginatedResponse<TmdbTvShow>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbTvShow>>(
      "/discover/tv",
      { params: { include_adult: false, ...params } }
    );
    return data;
  },

  async getDetails(tvId: number): Promise<TmdbTvShowDetails> {
    const { data } = await apiClient.get<TmdbTvShowDetails>(`/tv/${tvId}`);
    return data;
  },

  async getVideos(tvId: number): Promise<TmdbVideosResponse> {
    const { data } = await apiClient.get<TmdbVideosResponse>(
      `/tv/${tvId}/videos`
    );
    return data;
  },

  async getCredits(tvId: number): Promise<TmdbCreditsResponse> {
    const { data } = await apiClient.get<TmdbCreditsResponse>(
      `/tv/${tvId}/credits`
    );
    return data;
  },

  async getImages(tvId: number): Promise<TmdbImagesResponse> {
    const { data } = await apiClient.get<TmdbImagesResponse>(
      `/tv/${tvId}/images`,
      { params: { include_image_language: "en,null" } }
    );
    return data;
  },

  async getSimilar(
    tvId: number,
    page = 1
  ): Promise<TmdbPaginatedResponse<TmdbTvShow>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbTvShow>>(
      `/tv/${tvId}/similar`,
      { params: { page } }
    );
    return data;
  },

  async getRecommendations(
    tvId: number,
    page = 1
  ): Promise<TmdbPaginatedResponse<TmdbTvShow>> {
    const { data } = await apiClient.get<TmdbPaginatedResponse<TmdbTvShow>>(
      `/tv/${tvId}/recommendations`,
      { params: { page } }
    );
    return data;
  },

  async getSeasonDetails(
    tvId: number,
    seasonNumber: number
  ): Promise<TmdbSeasonDetailsResponse> {
    const { data } = await apiClient.get<TmdbSeasonDetailsResponse>(
      `/tv/${tvId}/season/${seasonNumber}`
    );
    return data;
  },
};
