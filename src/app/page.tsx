import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import { HomeContent } from "@/components/home/home-content";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080808] text-white">
      <Navbar />
      <HomeContent />
      <Footer />
    </div>
  );
}
