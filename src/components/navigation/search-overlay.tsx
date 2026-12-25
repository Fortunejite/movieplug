"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Film, Loader2, Search, Tv, X } from "lucide-react";
import { useMultiSearch } from "@/hooks/queries/use-search";
import { formatReleaseYear, getTmdbPosterUrl } from "@/lib/utils";
import { MovieRating } from "@/components/movies/movie-rating";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  const { data, isLoading, isError } = useMultiSearch(debouncedQuery);

  const results =
    data?.results.filter(
      (item) => item.media_type === "movie" || item.media_type === "tv"
    ) ?? [];

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search movies and TV shows"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#262626] bg-[#111111] shadow-2xl"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-[#262626] px-4 sm:px-5 py-3.5">
              <Search className="h-5 w-5 text-[#F20D25] shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search movies, TV shows, or titles..."
                className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-[#A1A1AA] focus:outline-none"
                aria-label="Search query"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="rounded-md p-1 text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg bg-[#191919] border border-[#262626] px-2.5 py-1 text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
              >
                ESC
              </button>
            </div>

            {/* Results Area */}
            <div className="max-h-[65vh] overflow-y-auto p-3 sm:p-4">
              {debouncedQuery.length < 2 ? (
                <div className="py-10 text-center text-sm text-[#A1A1AA]">
                  Type at least 2 characters to search movies and TV shows.
                </div>
              ) : isLoading ? (
                <div className="flex items-center justify-center gap-2.5 py-12 text-sm text-[#A1A1AA]">
                  <Loader2 className="h-4 w-4 animate-spin text-[#F20D25]" />
                  <span>Searching TMDB…</span>
                </div>
              ) : isError ? (
                <div className="py-10 text-center text-sm text-[#A1A1AA]">
                  Unable to complete search right now. Check your TMDB API
                  configuration.
                </div>
              ) : results.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#A1A1AA]">
                  No movies or TV shows found for &ldquo;{debouncedQuery}&rdquo;.
                </div>
              ) : (
                <ul className="divide-y divide-[#262626]/70">
                  {results.slice(0, 10).map((item) => {
                    const title = item.title ?? item.name ?? "Untitled";
                    const date = item.release_date ?? item.first_air_date;
                    const posterUrl = getTmdbPosterUrl(item.poster_path, "w185");
                    const href =
                      item.media_type === "tv"
                        ? `/tv/${item.id}`
                        : `/movies/${item.id}`;

                    return (
                      <li key={`${item.media_type}-${item.id}`}>
                        <Link
                          href={href}
                          onClick={onClose}
                          className="flex items-center gap-3.5 rounded-lg p-2.5 hover:bg-[#191919] transition-colors"
                        >
                          <div className="relative h-16 w-11 shrink-0 overflow-hidden rounded-md bg-[#191919] border border-[#262626]">
                            {posterUrl ? (
                              <Image
                                src={posterUrl}
                                alt={title}
                                fill
                                sizes="44px"
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[#A1A1AA]">
                                {item.media_type === "tv" ? (
                                  <Tv className="h-4 w-4" />
                                ) : (
                                  <Film className="h-4 w-4" />
                                )}
                              </div>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-white">
                              {title}
                            </p>
                            <div className="mt-1 flex items-center gap-2.5 text-xs text-[#A1A1AA]">
                              <span className="uppercase tracking-wider text-[10px] font-semibold text-[#F20D25]">
                                {item.media_type === "tv" ? "TV Show" : "Movie"}
                              </span>
                              <span>•</span>
                              <span>{formatReleaseYear(date)}</span>
                            </div>
                          </div>

                          <MovieRating
                            rating={item.vote_average}
                            variant="inline"
                            className="shrink-0"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
