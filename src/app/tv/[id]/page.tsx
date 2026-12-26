import { TvDetailsContent } from '@/components/tv/details/tv-details-content';

export default async function TvDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tvId = Number(id);

  return <TvDetailsContent tvId={tvId} />;
}
