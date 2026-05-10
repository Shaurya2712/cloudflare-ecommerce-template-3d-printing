import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";

export default function AdminInquiriesLoading() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="rounded-[2rem] border border-black/10 bg-white/80 p-8 shadow-[0_40px_120px_-60px_rgba(15,15,15,0.18)] backdrop-blur-3xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <ShimmerSkeleton className="h-4 w-32" />
            <ShimmerSkeleton className="h-9 w-64 mt-3" />
          </div>
          <ShimmerSkeleton className="h-4 w-80 max-w-xl" />
        </div>
      </header>

      {/* Filters */}
      <section className="space-y-6">
        <div className="grid gap-4 md:grid-cols-[1fr_220px] items-center">
          <div className="relative rounded-3xl border border-black/10 bg-white/80 px-4 py-3 shadow-[0_24px_70px_-45px_rgba(15,15,15,0.18)] backdrop-blur-2xl">
            <ShimmerSkeleton className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 rounded" />
            <ShimmerSkeleton className="h-5 w-full pl-12" />
          </div>

          <div className="rounded-3xl border border-black/10 bg-white/80 p-3 shadow-[0_24px_70px_-45px_rgba(15,15,15,0.18)] backdrop-blur-2xl">
            <ShimmerSkeleton className="h-4 w-24" />
            <ShimmerSkeleton className="mt-3 h-11 w-full rounded-2xl" />
          </div>
        </div>

        {/* Inquiry Cards Grid */}
        <div className="grid gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-[2rem] border border-black/10 bg-white/90 p-6 shadow-[0_24px_70px_-45px_rgba(15,15,15,0.18)] backdrop-blur-3xl"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <ShimmerSkeleton className="h-6 w-48" />
                      <ShimmerSkeleton className="h-4 w-64" />
                    </div>
                    <ShimmerSkeleton className="h-6 w-20 rounded-full" />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <ShimmerSkeleton className="h-4 w-16" />
                      <ShimmerSkeleton className="mt-1 h-5 w-24" />
                    </div>
                    <div>
                      <ShimmerSkeleton className="h-4 w-12" />
                      <ShimmerSkeleton className="mt-1 h-5 w-20" />
                    </div>
                    <div>
                      <ShimmerSkeleton className="h-4 w-20" />
                      <ShimmerSkeleton className="mt-1 h-5 w-16" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <ShimmerSkeleton className="h-4 w-24" />
                    <ShimmerSkeleton className="h-4 w-full" />
                    <ShimmerSkeleton className="h-4 w-3/4" />
                  </div>
                </div>

                <div className="flex flex-col gap-3 lg:w-64">
                  <ShimmerSkeleton className="h-10 w-full rounded-full" />
                  <ShimmerSkeleton className="h-10 w-full rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}