import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import { QueryProvider } from "@/components/providers/query-provider";
import "./globals.css";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/layout/footer";
import { Suspense } from "react";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Movieplug — Discover Movies, TV Shows & Trailers",
    template: "%s | Movieplug",
  },
  description:
    "A modern movie entertainment platform to discover trending releases, explore TV shows, watch trailers, and find your next favorite film.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${dmSans.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#080808] text-white font-sans selection:bg-[#F20D25] selection:text-white">
        <QueryProvider>
          <div className="flex min-h-screen flex-col bg-[#080808] text-white">
            <Suspense fallback={<div className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12" />}>
              <Navbar />
              {children}
              <Footer />
            </Suspense>
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}
