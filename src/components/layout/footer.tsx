import Link from "next/link";
import { FOOTER_LEGAL_LINKS, FOOTER_NAV_LINKS } from "@/constants/tmdb";
import { BrandLogo } from "@/components/shared/brand-logo";

export function Footer() {
  return (
    <footer className="mt-16 sm:mt-24 border-t border-[#262626] bg-[#080808]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Description */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo size="md" />
            <p className="max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              Movieplug is a modern cinema discovery platform built to help you
              explore trending films, acclaimed series, and upcoming releases in
              one streamlined destination.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Movieplug
            </h3>
            <ul className="grid grid-cols-2 gap-2.5">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar + TMDB Attribution */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#262626] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#A1A1AA]">
            © {new Date().getFullYear()} Movieplug. All rights reserved.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-xs text-[#A1A1AA]">
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#FF650D] transition-colors"
            >
              <span className="inline-block rounded bg-[#01B4E4]/15 border border-[#01B4E4]/40 px-2 py-0.5 text-[10px] tracking-wider uppercase text-[#01B4E4]">
                TMDB
              </span>
            </a>
            <span>
              This product uses the TMDB API but is not endorsed or certified by
              TMDB.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
