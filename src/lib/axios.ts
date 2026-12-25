import axios from "axios";
import { TMDB_API_BASE_URL } from "@/constants/tmdb";

/**
 * Client-side Axios instance that routes requests through our Next.js
 * server-side TMDB proxy (/api/tmdb), keeping TMDB_API_KEY private.
 */
export const apiClient = axios.create({
  baseURL: "/api/tmdb",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Server-side Axios instance for direct communication with TMDB API v3.
 * Only import and use this in Server Components, Route Handlers, or Server Actions.
 */
export const tmdbServerClient = axios.create({
  baseURL: TMDB_API_BASE_URL,
  timeout: 15000,
  headers: {
    Accept: "application/json",
  },
});
