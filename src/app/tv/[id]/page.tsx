import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import { TvDetailsContent } from "@/components/tv/details/tv-details-content";

export default async function TvDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tvId = Number(id);

  return (
    <div className="flex min-h-screen flex-col bg-[#080808] text-white">
      <Navbar />
      <TvDetailsContent tvId={tvId} />
      <Footer />
    </div>
  );
}
