"use client";

import { useState } from "react";
import Image from "next/image";
import { Film } from "lucide-react";
import { cn, getTmdbPosterUrl } from "@/lib/utils";
import type { TmdbPosterSize } from "@/constants/tmdb";

interface MoviePosterProps {
  posterPath: string | null | undefined;
  title: string;
  size?: TmdbPosterSize;
  priority?: boolean;
  className?: string;
}

export function MoviePoster({
  posterPath,
  title,
  size = "w500",
  priority = false,
  className,
}: MoviePosterProps) {
  const [hasError, setHasError] = useState(false);
  const imageUrl = getTmdbPosterUrl(posterPath, size);

  if (!imageUrl || hasError) {
    return (
      <div
        className={cn(
          "relative flex aspect-[2/3] w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#111111] border border-[#262626] p-4 text-center",
          className
        )}
      >
        <Film className="h-7 w-7 text-[#A1A1AA]/60" />
        <span className="line-clamp-2 text-xs font-medium text-[#A1A1AA]">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-[#111111] border border-[#262626]/80",
        className
      )}
    >
      <Image
        src={imageUrl}
        alt={`${title} poster`}
        fill
        sizes="(max-width: 640px) 46vw, (max-width: 1024px) 24vw, 18vw"
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        onError={() => setHasError(true)}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
    </div>
  );
}
