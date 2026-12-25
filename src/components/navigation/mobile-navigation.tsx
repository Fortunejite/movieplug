"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, User, X } from "lucide-react";
import { NAV_LINKS } from "@/constants/tmdb";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/shared/brand-logo";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export function MobileNavigation({
  isOpen,
  onClose,
  onOpenSearch,
}: MobileNavigationProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 md:hidden bg-black/75 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto flex h-full w-72 max-w-[82vw] flex-col border-l border-[#262626] bg-[#080808] p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-5 border-b border-[#262626]">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#111111] border border-[#262626] text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[#191919] text-white border border-[#262626]"
                        : "text-[#A1A1AA] hover:text-white hover:bg-[#111111]"
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F20D25]" />
                    ) : null}
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 space-y-3 border-t border-[#262626] pt-6">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSearch();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg bg-[#111111] border border-[#262626] px-3.5 py-2.5 text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4 text-[#F20D25]" />
                <span>Search Titles</span>
              </button>

              <Link
                href="/signin"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F20D25] hover:bg-[#d90b20] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <User className="h-4 w-4" />
                <span>Sign In</span>
              </Link>
            </div>
          </motion.nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
