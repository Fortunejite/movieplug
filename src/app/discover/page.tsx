import type { Metadata } from "next";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import { DiscoverContent } from "@/components/browse/discover-content";

export const metadata: Metadata = {
  title: "Discover",
  description:
    "Discover movies and TV shows by genre, release year, rating, and popularity on Movieplug.",
};

export default function DiscoverPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080808] text-white">
      <Navbar />
      <DiscoverContent />
      <Footer />
    </div>
  );
}
