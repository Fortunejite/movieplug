"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Film, X } from "lucide-react";

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  youtubeKey?: string | null;
  isLoading?: boolean;
}

export function TrailerModal({
  isOpen,
  onClose,
  title,
  youtubeKey,
  isLoading = false,
}: TrailerModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} Trailer`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-xl border border-[#262626] bg-[#111111] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#262626] px-4 sm:px-6 py-3.5">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-widest text-[#F20D25] font-semibold">
                  Official Trailer
                </p>
                <h3 className="truncate text-base sm:text-lg font-semibold text-white">
                  {title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close trailer modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#191919] text-[#A1A1AA] hover:text-white hover:bg-[#262626] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-[#080808]">
              {isLoading ? (
                <div className="flex h-full w-full items-center justify-center text-sm text-[#A1A1AA]">
                  Loading trailer…
                </div>
              ) : youtubeKey ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${youtubeKey}?autoplay=1&rel=0`}
                  title={`${title} Trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#191919] border border-[#262626] text-[#A1A1AA]">
                    <Film className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-medium text-white">
                    Trailer unavailable
                  </p>
                  <p className="max-w-sm text-xs text-[#A1A1AA]">
                    No official trailer was returned by TMDB for this title.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
