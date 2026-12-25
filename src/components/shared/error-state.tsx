"use client";

import axios from "axios";
import { AlertTriangle, KeyRound, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ErrorStateProps {
  error?: unknown;
  title?: string;
  onRetry?: () => void;
  className?: string;
}

function getErrorDetails(error: unknown): {
  isMissingApiKey: boolean;
  message: string;
} {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      | { error?: string; message?: string }
      | undefined;

    if (data?.error === "TMDB_API_KEY_MISSING") {
      return {
        isMissingApiKey: true,
        message:
          data.message ??
          "TMDB_API_KEY is not configured in your server environment.",
      };
    }

    return {
      isMissingApiKey: false,
      message: data?.message ?? error.message ?? "Unable to reach TMDB.",
    };
  }

  if (error instanceof Error) {
    return { isMissingApiKey: false, message: error.message };
  }

  return {
    isMissingApiKey: false,
    message: "An unexpected error occurred while loading content.",
  };
}

export function ErrorState({
  error,
  title = "Unable to load titles",
  onRetry,
  className,
}: ErrorStateProps) {
  const { isMissingApiKey, message } = getErrorDetails(error);

  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center text-center rounded-xl border border-[#262626] bg-[#111111] px-6 py-10",
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F20D25]/10 border border-[#F20D25]/30 text-[#F20D25] mb-4">
        {isMissingApiKey ? (
          <KeyRound className="h-5 w-5" />
        ) : (
          <AlertTriangle className="h-5 w-5" />
        )}
      </div>

      <h3 className="text-base font-semibold text-white">
        {isMissingApiKey ? "TMDB API Key Required" : title}
      </h3>

      <p className="mt-1.5 max-w-lg text-sm text-[#A1A1AA]">{message}</p>

      {isMissingApiKey ? (
        <div className="mt-4 rounded-lg bg-[#080808] border border-[#262626] px-4 py-2.5 text-xs text-[#A1A1AA] font-mono">
          Add <span className="text-white">TMDB_API_KEY=your_api_key</span> to{" "}
          <span className="text-white">.env.local</span> and restart the server.
        </div>
      ) : null}

      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#191919] hover:bg-[#262626] border border-[#262626] px-4 py-2 text-sm font-medium text-white transition-colors cursor-pointer"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>
      ) : null}
    </div>
  );
}
