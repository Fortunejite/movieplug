import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  className?: string;
}

export function SkeletonBlock({ className }: LoadingSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-xl bg-[#191919] border border-[#262626]/60",
        className
      )}
    />
  );
}

export function HeroSkeleton() {
  return (
    <section
      aria-label="Loading featured title"
      className="relative w-full min-h-[calc(82vh-64px)] sm:min-h-[calc(84vh-72px)] flex items-end bg-[#080808] overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#111111] to-[#141414] animate-pulse" />
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-12 sm:pt-16">
        <div className="max-w-2xl space-y-5">
          <div className="flex items-center gap-2.5">
            <SkeletonBlock className="h-6 w-28 rounded-full" />
            <SkeletonBlock className="h-6 w-20 rounded-full" />
          </div>
          <SkeletonBlock className="h-14 sm:h-20 w-4/5" />
          <div className="flex items-center gap-4">
            <SkeletonBlock className="h-5 w-14" />
            <SkeletonBlock className="h-5 w-16" />
            <SkeletonBlock className="h-5 w-20" />
          </div>
          <div className="space-y-2.5">
            <SkeletonBlock className="h-4 w-full" />
            <SkeletonBlock className="h-4 w-11/12" />
            <SkeletonBlock className="h-4 w-3/4" />
          </div>
          <div className="flex items-center gap-3 pt-2">
            <SkeletonBlock className="h-12 w-40 rounded-xl" />
            <SkeletonBlock className="h-12 w-36 rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CarouselSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="h-6 w-1 rounded-full" />
          <SkeletonBlock className="h-8 w-44" />
        </div>
        <SkeletonBlock className="h-5 w-16" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-5">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="space-y-2.5">
            <SkeletonBlock className="aspect-[2/3] w-full rounded-xl" />
            <SkeletonBlock className="h-4 w-4/5" />
            <SkeletonBlock className="h-3.5 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function LoadingSkeleton({ className }: LoadingSkeletonProps) {
  return <SkeletonBlock className={className} />;
}
