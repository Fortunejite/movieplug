import { Suspense } from "react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import { TvWatchContent } from "@/components/watch/tv-watch-content";
import { SkeletonBlock } from "@/components/shared/loading-skeleton";

export default async function TvWatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tvId = Number(id);

  return (
    <div className="flex min-h-screen flex-col bg-[#080808] text-white">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-10 space-y-6">
            <SkeletonBlock className="h-6 w-48" />
            <SkeletonBlock className="aspect-video w-full" />
          </main>
        }
      >
        <TvWatchContent tvId={tvId} />
      </Suspense>
      <Footer />
    </div>
  );
}
