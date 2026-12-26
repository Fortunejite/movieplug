import { MovieDetailsContent } from '@/components/movies/details/movie-details-content';

export default async function MovieDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movieId = Number(id);

  return <MovieDetailsContent movieId={movieId} />;
}
