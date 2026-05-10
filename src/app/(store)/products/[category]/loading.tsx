import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";

export default function CategoryLoading() {
  return (
    <div className="px-6 sm:px-12 py-20 sm:py-24">
      {/* Breadcrumbs Skeleton */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm">
          <ShimmerSkeleton className="h-4 w-16" />
          <ShimmerSkeleton className="h-4 w-4" />
          <ShimmerSkeleton className="h-4 w-24" />
        </div>
      </div>

      {/* Header Section */}
      <div className="mb-10 space-y-3">
        <ShimmerSkeleton className="h-4 w-20" />
        <ShimmerSkeleton className="h-12 w-80 sm:h-14" />
        <ShimmerSkeleton className="h-5 w-full max-w-2xl" />
      </div>

      {/* Products Grid */}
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
  );
}