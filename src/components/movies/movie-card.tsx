"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import type { MediaCardItem } from "@/services/tmdb/types";
import { cn, formatReleaseDate, formatReleaseYear } from "@/lib/utils";
import { MoviePoster } from "./movie-poster";
import { MovieRating } from "./movie-rating";

interface MovieCardProps {
  item: MediaCardItem;
  showFullDate?: boolean;
  priority?: boolean;
  className?: string;
}

export function MovieCard({
  item,
  showFullDate = false,
  priority = false,
  className,
}: MovieCardProps) {
  const href =
    item.mediaType === "tv" ? `/tv/${item.id}` : `/movies/${item.id}`;
  const dateLabel = showFullDate
    ? formatReleaseDate(item.releaseDate)
    : formatReleaseYear(item.releaseDate);

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn("group relative flex flex-col", className)}
    >
      <Link
        href={href}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F20D25] rounded-xl"
      >
        <div className="relative">
          <MoviePoster
            posterPath={item.posterPath}
            title={item.title}
            priority={priority}
          />

          {/* Subtle gradient & hover action */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          <div className="pointer-events-none absolute top-2.5 right-2.5">
            <MovieRating rating={item.voteAverage} variant="badge" />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
          >
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F20D25] px-2.5 py-1 text-[11px] font-semibold text-white shadow-md">
              <Play className="h-3 w-3 fill-white" />
              Details
            </span>
            {item.mediaType === "tv" ? (
              <span className="rounded-md bg-black/75 border border-white/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white">
                Series
              </span>
            ) : null}
          </div>
        </div>

        <div className="mt-2.5 space-y-0.5 px-0.5">
          <h3 className="truncate text-sm font-medium text-white group-hover:text-[#F20D25] transition-colors">
            {item.title}
          </h3>
          <p className="text-xs text-[#A1A1AA]">{dateLabel}</p>
        </div>
      </Link>
    </motion.article>
  );
}
