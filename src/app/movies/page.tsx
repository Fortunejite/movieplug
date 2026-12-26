import { Suspense } from "react";
import type { Metadata } from "next";
import { MoviesBrowseContent } from "@/components/browse/movies-browse-content";
import { CarouselSkeleton } from "@/components/shared/loading-skeleton";

export const metadata: Metadata = {
  title: "Movies",
  description:
    "Explore popular, now playing, top-rated, and upcoming movies on Movieplug.",
};

export default function MoviesPage() {
  return (
      <Suspense
        fallback={
          <div className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12">
            <CarouselSkeleton count={12} />
          </div>
        }
      >
        <MoviesBrowseContent />
      </Suspense>
  );
}
