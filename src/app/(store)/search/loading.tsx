import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";

export default function SearchLoading() {
  return (
    <div className="min-h-screen px-4 sm:px-12 pb-20 pt-40 sm:pb-24 sm:pt-44 md:px-6 md:py-20 md:pt-20 md:pb-24">
      <div className="pointer-events-none fixed inset-x-0 top-24 z-40 bg-gradient-to-b from-white/95 via-white/80 to-transparent pb-6 pt-6 backdrop-blur-2xl dark:from-slate-950/90 dark:via-slate-950/75 md:hidden">
        <div className="pointer-events-auto mx-auto w-full max-w-md px-4 sm:px-12">
          <ShimmerSkeleton className="h-12 w-full rounded-full" />
        </div>
      </div>

      {/* Header Section */}
      <div className="mx-auto mb-16 max-w-4xl space-y-4 text-center">
        <ShimmerSkeleton className="h-4 w-40" />
        <ShimmerSkeleton className="h-12 w-80 sm:h-14" />
        <ShimmerSkeleton className="h-5 w-full max-w-2xl" />
        <ShimmerSkeleton className="h-4 w-32" />
      </div>

      {/* Filters & Results */}
      <div className="mx-auto max-w-7xl">
        {/* Active Filters Skeleton */}
        <div className="mb-8 flex flex-wrap gap-3">
          <ShimmerSkeleton className="h-10 w-24 rounded-full" />
          <ShimmerSkeleton className="h-10 w-32 rounded-full" />
        </div>

        {/* Category Filter Card Skeleton */}
        <div className="mb-12 rounded-[1.5rem] border border-white/15 bg-white/50 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/50">
          <ShimmerSkeleton className="h-5 w-40 mb-4" />
          <div className="flex flex-wrap gap-3">
            <ShimmerSkeleton className="h-9 w-20 rounded-full" />
            <ShimmerSkeleton className="h-9 w-24 rounded-full" />
            <ShimmerSkeleton className="h-9 w-22 rounded-full" />
            <ShimmerSkeleton className="h-9 w-18 rounded-full" />
            <ShimmerSkeleton className="h-9 w-26 rounded-full" />
          </div>
        </div>

        {/* Products Grid Skeleton */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/90 p-6 shadow-[0_24px_70px_-40px_rgba(15,15,15,0.4)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80"
            >
              <div className="aspect-square overflow-hidden rounded-xl">
                <ShimmerSkeleton className="h-full w-full" />
              </div>
              <div className="mt-4 space-y-2">
                <ShimmerSkeleton className="h-5 w-3/4" />
                <ShimmerSkeleton className="h-4 w-1/2" />
                <ShimmerSkeleton className="h-6 w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}