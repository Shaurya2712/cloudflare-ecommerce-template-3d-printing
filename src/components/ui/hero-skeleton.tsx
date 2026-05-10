import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";
import { cn } from "@/lib/utils";

interface HeroSkeletonProps {
  className?: string;
  showStats?: boolean;
  showButtons?: boolean;
  showLiveQueue?: boolean;
}

export function HeroSkeleton({
  className,
  showStats = true,
  showButtons = true,
  showLiveQueue = true
}: HeroSkeletonProps) {
  return (
    <section className={cn("relative overflow-hidden px-6 sm:px-12 py-24", className)}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.16),_transparent_32%),radial-gradient(circle_at_10%_20%,_rgba(196,174,92,0.12),_transparent_22%),linear-gradient(120deg,_rgba(255,255,255,0.04),_rgba(255,255,255,0)))] opacity-90" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/60 to-transparent blur-3xl" />
      <div className="mx-auto flex max-w-7xl flex-col gap-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative z-10 max-w-2xl space-y-8">
          <div className="space-y-6">
            <ShimmerSkeleton className="h-16 w-full sm:h-20 lg:h-24" />
            <ShimmerSkeleton className="h-6 w-3/4" />
            {showButtons && (
              <div className="flex flex-wrap gap-4">
                <ShimmerSkeleton className="h-12 w-40 rounded-full" />
                <ShimmerSkeleton className="h-12 w-44 rounded-full" />
              </div>
            )}
          </div>

          {showStats && (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="rounded-3xl border border-white/15 bg-white/80 p-6 shadow-[0_28px_70px_-40px_rgba(15,15,15,0.35)] backdrop-blur-3xl dark:border-white/10 dark:bg-slate-950/60">
                  <ShimmerSkeleton className="h-4 w-32" />
                  <ShimmerSkeleton className="mt-4 h-8 w-20" />
                  <ShimmerSkeleton className="mt-3 h-4 w-full" />
                </div>
              ))}
            </div>
          )}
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
            {showLiveQueue && (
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}