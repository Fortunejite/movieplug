import {
  TMDB_IMAGE_BASE_URL,
  type TmdbBackdropSize,
  type TmdbPosterSize,
  type TmdbProfileSize,
} from "@/constants/tmdb";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function getTmdbPosterUrl(
  path: string | null | undefined,
  size: TmdbPosterSize = "w500"
): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export function getTmdbBackdropUrl(
  path: string | null | undefined,
  size: TmdbBackdropSize = "w1280"
): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export function getTmdbProfileUrl(
  path: string | null | undefined,
  size: TmdbProfileSize = "w185"
): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export function getTmdbLogoUrl(
  path: string | null | undefined,
  size: TmdbPosterSize = "w500"
): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export function formatCurrency(amount?: number | null): string | null {
  if (!amount || amount <= 0) return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatReleaseYear(dateString?: string | null): string {
  if (!dateString) return "TBA";
  const year = dateString.slice(0, 4);
  return /^\d{4}$/.test(year) ? year : "TBA";
}

export function formatReleaseDate(dateString?: string | null): string {
  if (!dateString) return "Release date TBA";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "Release date TBA";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatRuntime(minutes?: number | null): string | null {
  if (!minutes || minutes <= 0) return null;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}

export function formatRating(voteAverage?: number | null): string {
  if (typeof voteAverage !== "number" || voteAverage <= 0) return "NR";
  return voteAverage.toFixed(1);
}

export function truncateText(text: string, maxLength: number): string {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}
