import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";

export default function HomePageLoading() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Showcase Skeleton */}
      <section className="relative overflow-hidden px-6 sm:px-12 py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.16),_transparent_32%),radial-gradient(circle_at_10%_20%,_rgba(196,174,92,0.12),_transparent_22%),linear-gradient(120deg,_rgba(255,255,255,0.04),_rgba(255,255,255,0)))] opacity-90" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/60 to-transparent blur-3xl" />
        <div className="mx-auto flex max-w-8xl flex-col gap-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative z-10 max-w-2xl space-y-8">
            <div className="space-y-6">
              <ShimmerSkeleton className="h-16 w-full sm:h-20 lg:h-24" />
              <ShimmerSkeleton className="h-6 w-3/4" />
              <div className="flex flex-wrap gap-4">
                <ShimmerSkeleton className="h-12 w-40 rounded-full" />
                <ShimmerSkeleton className="h-12 w-44 rounded-full" />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-3xl border border-white/15 bg-white/80 p-6 shadow-[0_28px_70px_-40px_rgba(15,15,15,0.35)] backdrop-blur-3xl dark:border-white/10 dark:bg-slate-950/60">
                  <ShimmerSkeleton className="h-4 w-32" />
                  <ShimmerSkeleton className="mt-4 h-8 w-20" />
                  <ShimmerSkeleton className="mt-3 h-4 w-full" />
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex-1">
            <div className="absolute -right-8 top-16 h-80 w-80 rounded-[2.5rem] bg-gradient-to-br from-accent/20 via-white/10 to-transparent blur-3xl" />
            <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-slate-950/80 p-6 shadow-[0_40px_120px_-50px_rgba(15,15,15,0.55)] backdrop-blur-3xl">
              <div className="grid gap-5 rounded-[2.5rem] bg-slate-950/95 p-6 shadow-inner shadow-black/10">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div key={i} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <ShimmerSkeleton className="h-3 w-24" />
                    <ShimmerSkeleton className="mt-3 h-4 w-full" />
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-[2.5rem] border border-white/10 bg-black/70 p-6">
                <div className="flex items-center justify-between gap-6">
                  <div>
                    <ShimmerSkeleton className="h-4 w-32" />
                    <ShimmerSkeleton className="mt-3 h-6 w-48" />
                  </div>
                  <ShimmerSkeleton className="h-10 w-16 rounded-3xl" />
                </div>
                <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
                  <ShimmerSkeleton className="h-full w-3/5 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section Skeleton */}
      <section className="relative mx-auto max-w-7xl px-6 sm:px-12 py-20 sm:py-24">
        <div className="mb-12 flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <ShimmerSkeleton className="h-9 w-80" />
              <ShimmerSkeleton className="mt-2 h-4 w-96" />
            </div>
            <ShimmerSkeleton className="h-11 w-32 rounded-full" />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/85 p-8 text-left shadow-[0_24px_70px_-40px_rgba(15,15,15,0.4)] dark:border-white/10 dark:bg-slate-950/75"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent-soft via-transparent to-transparent opacity-80 blur-2xl" />
              <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                <div>
                  <ShimmerSkeleton className="h-3 w-16" />
                  <ShimmerSkeleton className="mt-4 h-7 w-40" />
                </div>
                <ShimmerSkeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products Section Skeleton */}
      <section className="relative mx-auto max-w-7xl px-6 sm:px-12 py-10 sm:py-24">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <ShimmerSkeleton className="h-9 w-80" />
            <ShimmerSkeleton className="mt-2 h-4 w-80" />
          </div>
          <ShimmerSkeleton className="h-11 w-36 rounded-full" />
        </div>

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
      </section>
    </div>
  );
}