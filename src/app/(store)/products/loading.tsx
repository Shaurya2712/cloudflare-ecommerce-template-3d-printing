import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";

export default function AllProductsLoading() {
  return (
    <div className="px-6 sm:px-12 py-20 sm:py-24 max-w-7xl mx-auto w-full min-h-[70vh]">
      {/* Header Section */}
      <div className="mb-12 space-y-4">
        <ShimmerSkeleton className="h-4 w-48" />
        <ShimmerSkeleton className="h-12 w-96 sm:h-14" />
        <ShimmerSkeleton className="h-5 w-full max-w-2xl" />
      </div>

      {/* Category Filter Section */}
      <div className="mb-10">
        <div className="flex items-center justify-between gap-4">
          <ShimmerSkeleton className="h-4 w-32" />
          <ShimmerSkeleton className="h-4 w-16" />
        </div>

        <div className="mt-4 flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <ShimmerSkeleton key={i} className="h-11 w-24 shrink-0 rounded-full" />
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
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