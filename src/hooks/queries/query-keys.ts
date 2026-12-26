export const tmdbQueryKeys = {
  all: ["tmdb"] as const,

  movies: () => [...tmdbQueryKeys.all, "movies"] as const,
  trendingMovies: (page = 1) =>
    [...tmdbQueryKeys.movies(), "trending", page] as const,
  popularMovies: (page = 1) =>
    [...tmdbQueryKeys.movies(), "popular", page] as const,
  nowPlayingMovies: (page = 1) =>
    [...tmdbQueryKeys.movies(), "now-playing", page] as const,
  topRatedMovies: (page = 1) =>
    [...tmdbQueryKeys.movies(), "top-rated", page] as const,
  upcomingMovies: (page = 1) =>
    [...tmdbQueryKeys.movies(), "upcoming", page] as const,
  movieDetails: (movieId: number) =>
    [...tmdbQueryKeys.movies(), "detail", movieId] as const,
  movieVideos: (movieId: number) =>
    [...tmdbQueryKeys.movies(), "videos", movieId] as const,
  movieCredits: (movieId: number) =>
    [...tmdbQueryKeys.movies(), "credits", movieId] as const,
  movieImages: (movieId: number) =>
    [...tmdbQueryKeys.movies(), "images", movieId] as const,
  similarMovies: (movieId: number, page = 1) =>
    [...tmdbQueryKeys.movies(), "similar", movieId, page] as const,
  recommendedMovies: (movieId: number, page = 1) =>
    [...tmdbQueryKeys.movies(), "recommendations", movieId, page] as const,
  discoverMovies: (params: Record<string, unknown>) =>
    [...tmdbQueryKeys.movies(), "discover", params] as const,

  tv: () => [...tmdbQueryKeys.all, "tv"] as const,
  trendingTv: (page = 1) => [...tmdbQueryKeys.tv(), "trending", page] as const,
  popularTv: (page = 1) => [...tmdbQueryKeys.tv(), "popular", page] as const,
  topRatedTv: (page = 1) => [...tmdbQueryKeys.tv(), "top-rated", page] as const,
  onTheAirTv: (page = 1) => [...tmdbQueryKeys.tv(), "on-the-air", page] as const,
  tvDetails: (tvId: number) =>
    [...tmdbQueryKeys.tv(), "detail", tvId] as const,
  tvVideos: (tvId: number) =>
    [...tmdbQueryKeys.tv(), "videos", tvId] as const,
  tvCredits: (tvId: number) =>
    [...tmdbQueryKeys.tv(), "credits", tvId] as const,
  tvImages: (tvId: number) =>
    [...tmdbQueryKeys.tv(), "images", tvId] as const,
  similarTv: (tvId: number, page = 1) =>
    [...tmdbQueryKeys.tv(), "similar", tvId, page] as const,
  recommendedTv: (tvId: number, page = 1) =>
    [...tmdbQueryKeys.tv(), "recommendations", tvId, page] as const,
  tvSeason: (tvId: number, seasonNumber: number) =>
    [...tmdbQueryKeys.tv(), "season", tvId, seasonNumber] as const,
  discoverTv: (params: Record<string, unknown>) =>
    [...tmdbQueryKeys.tv(), "discover", params] as const,

  genres: () => [...tmdbQueryKeys.all, "genres"] as const,
  movieGenres: () => [...tmdbQueryKeys.genres(), "movie"] as const,
  tvGenres: () => [...tmdbQueryKeys.genres(), "tv"] as const,

  search: (query: string, page = 1) =>
    [...tmdbQueryKeys.all, "search", query, page] as const,
};
