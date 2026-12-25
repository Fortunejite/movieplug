import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import { TvBrowseContent } from "@/components/browse/tv-browse-content";
import { CarouselSkeleton } from "@/components/shared/loading-skeleton";

export const metadata: Metadata = {
  title: "TV Shows",
  description:
    "Discover popular, trending, top-rated, and currently airing TV series on Movieplug.",
};

export default function TvPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080808] text-white">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12">
            <CarouselSkeleton count={12} />
          </div>
        }
      >
        <TvBrowseContent />
      </Suspense>
      <Footer />
    </div>
  );
}
