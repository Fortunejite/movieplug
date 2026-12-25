"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
  isLoading?: boolean;
}

export function PaginationControls({
  page,
  totalPages,
  onPageChange,
  isLoading = false,
}: PaginationControlsProps) {
  const cappedTotal = Math.min(totalPages, 500);
  if (cappedTotal <= 1) return null;

  return (
    <div className="mt-10 flex items-center justify-center gap-3">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page <= 1 || isLoading}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#111111] px-4 py-2 text-sm font-medium text-white hover:bg-[#191919] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Previous</span>
      </button>

      <span className="px-3 text-xs sm:text-sm text-[#A1A1AA]">
        Page <strong className="text-white">{page}</strong> of{" "}
        <strong className="text-white">{cappedTotal}</strong>
      </span>

      <button
        type="button"
        onClick={() => onPageChange(Math.min(cappedTotal, page + 1))}
        disabled={page >= cappedTotal || isLoading}
        className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#111111] px-4 py-2 text-sm font-medium text-white hover:bg-[#191919] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
      >
        <span>Next</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
