import { MovieWatchContent } from '@/components/watch/movie-watch-content';

export default async function MovieWatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movieId = Number(id);

  return <MovieWatchContent movieId={movieId} />;
}
