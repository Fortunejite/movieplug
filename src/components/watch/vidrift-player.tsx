"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { VIDRIFT_EMBED_ORIGIN } from "@/lib/vidrift";
import { cn } from "@/lib/utils";

interface VidRiftPlayerProps {
  src: string;
  title: string;
  exitHref?: string;
  className?: string;
}

export function VidRiftPlayer({
  src,
  title,
  exitHref,
  className,
}: VidRiftPlayerProps) {
  const router = useRouter();

  useEffect(() => {
    if (!exitHref) return;

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== VIDRIFT_EMBED_ORIGIN) return;

      const isExitEvent =
        event.data === "vidrift:exit" ||
        (typeof event.data === "object" &&
          event.data !== null &&
          (event.data as { type?: string; event?: string }).type ===
            "vidrift:exit");

      if (isExitEvent) {
        router.push(exitHref);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [exitHref, router]);

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-xl border border-[#262626] bg-black shadow-2xl",
        className
      )}
    >
      <iframe
        key={src}
        src={src}
        title={title}
        allowFullScreen
        allow="autoplay; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-full w-full border-0"
      />
    </div>
  );
}
