"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, User } from "lucide-react";
import { NAV_LINKS } from "@/constants/tmdb";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/shared/brand-logo";
import { MobileNavigation } from "./mobile-navigation";
import { SearchOverlay } from "./search-overlay";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-40 transition-all duration-300",
          isScrolled
            ? "bg-[#080808]/95 backdrop-blur-md border-b border-[#262626]/90 shadow-lg"
            : "bg-gradient-to-b from-black/85 via-black/45 to-transparent border-b border-transparent"
        )}
      >
        <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Left: Brand + Primary Nav */}
          <div className="flex items-center gap-8 lg:gap-10">
            <BrandLogo size="md" />

            <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative px-3.5 py-2 text-sm font-medium transition-colors rounded-lg",
                      isActive
                        ? "text-white"
                        : "text-[#A1A1AA] hover:text-white"
                    )}
                  >
                    {link.label}
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3.5 bottom-0.5 h-0.5 rounded-full bg-[#F20D25]"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right: Search + User / Mobile Menu */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
              className="inline-flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-2 text-sm text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4 text-white" />
              <span className="hidden lg:inline text-xs">Search</span>
              <kbd className="hidden xl:inline-block rounded bg-black/50 border border-white/10 px-1.5 py-0.5 text-[10px] font-mono text-[#A1A1AA]">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/signin"
              className="hidden md:inline-flex items-center gap-2 rounded-lg bg-[#F20D25] hover:bg-[#d90b20] px-4 py-2 text-sm font-semibold text-white transition-colors"
            >
              <User className="h-4 w-4" />
              <span>Sign In</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
