import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import { MovieDetailsContent } from "@/components/movies/details/movie-details-content";

export default async function MovieDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movieId = Number(id);

  return (
    <div className="flex min-h-screen flex-col bg-[#080808] text-white">
      <Navbar />
      <MovieDetailsContent movieId={movieId} />
      <Footer />
    </div>
  );
}
