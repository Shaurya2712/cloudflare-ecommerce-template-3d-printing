import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";

export default function ProductDetailLoading() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20 sm:py-24">
      {/* Breadcrumbs Skeleton */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm">
          <ShimmerSkeleton className="h-4 w-16" />
          <ShimmerSkeleton className="h-4 w-4" />
          <ShimmerSkeleton className="h-4 w-24" />
          <ShimmerSkeleton className="h-4 w-4" />
          <ShimmerSkeleton className="h-4 w-32" />
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Image Gallery Skeleton */}
        <div className="space-y-6">
          <div className="relative aspect-square overflow-hidden rounded-[3rem] border border-white/10 bg-white/90 shadow-[0_40px_120px_-50px_rgba(15,15,15,0.55)] backdrop-blur-3xl dark:bg-slate-950/80">
            <ShimmerSkeleton className="h-full w-full" />

            {/* Navigation arrows skeleton */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <ShimmerSkeleton className="h-12 w-12 rounded-full" />
            </div>
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <ShimmerSkeleton className="h-12 w-12 rounded-full" />
            </div>

            {/* Discount badge skeleton */}
            <div className="absolute right-4 top-4">
              <ShimmerSkeleton className="h-8 w-20 rounded-full" />
            </div>
          </div>
        </div>

        {/* Product Info Skeleton */}
        <div className="space-y-8">
          <div className="space-y-4">
            <ShimmerSkeleton className="h-6 w-24 rounded-full" />
            <ShimmerSkeleton className="h-12 w-full sm:h-14" />
            <div className="space-y-2">
              <ShimmerSkeleton className="h-4 w-full" />
              <ShimmerSkeleton className="h-4 w-3/4" />
              <ShimmerSkeleton className="h-4 w-1/2" />
            </div>
          </div>

          {/* Price Card Skeleton */}
          <div className="grid gap-6 rounded-[2rem] border border-slate-200/70 bg-white/95 p-6 shadow-[0_30px_80px_-45px_rgba(15,15,15,0.08)] backdrop-blur-3xl dark:border-white/10 dark:bg-slate-950/80">
            <div className="flex items-center justify-between gap-6">
              <div>
                <ShimmerSkeleton className="h-4 w-12" />
                <div className="mt-2 flex items-end gap-4">
                  <ShimmerSkeleton className="h-12 w-32" />
                  <ShimmerSkeleton className="h-6 w-20" />
                </div>
              </div>
              <ShimmerSkeleton className="h-10 w-24 rounded-3xl" />
            </div>

            <div className="grid gap-5">
              <div className="space-y-3">
                <ShimmerSkeleton className="h-4 w-20" />
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <ShimmerSkeleton className="h-10 w-full rounded-3xl" />
                  <ShimmerSkeleton className="h-10 w-full rounded-3xl" />
                  <ShimmerSkeleton className="h-10 w-full rounded-3xl" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <ShimmerSkeleton className="h-10 w-full rounded-3xl" />
                <ShimmerSkeleton className="h-10 w-full rounded-3xl" />
                <ShimmerSkeleton className="h-10 w-full rounded-3xl" />
              </div>
            </div>
          </div>

          {/* Options Card Skeleton */}
          <div className="grid gap-8 rounded-[2rem] border border-slate-200/70 bg-white/95 p-6 shadow-[0_24px_80px_-45px_rgba(15,15,15,0.08)] backdrop-blur-3xl dark:border-white/10 dark:bg-slate-950/80">
            <div className="space-y-4">
              <ShimmerSkeleton className="h-4 w-32" />
              <div className="flex flex-wrap gap-3">
                <ShimmerSkeleton className="h-11 w-20 rounded-full" />
                <ShimmerSkeleton className="h-11 w-24 rounded-full" />
                <ShimmerSkeleton className="h-11 w-22 rounded-full" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
              <ShimmerSkeleton className="h-11 w-20 rounded-[1.75rem]" />
              <div className="flex items-center gap-4">
                <ShimmerSkeleton className="h-12 w-12 rounded-full" />
                <ShimmerSkeleton className="h-6 w-8" />
                <ShimmerSkeleton className="h-12 w-12 rounded-full" />
              </div>
            </div>

            <ShimmerSkeleton className="h-14 w-full rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}