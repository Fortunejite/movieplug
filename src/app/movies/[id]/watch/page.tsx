import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import { MovieWatchContent } from "@/components/watch/movie-watch-content";

export default async function MovieWatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movieId = Number(id);

  return (
    <div className="flex min-h-screen flex-col bg-[#080808] text-white">
      <Navbar />
      <MovieWatchContent movieId={movieId} />
      <Footer />
    </div>
  );
}
