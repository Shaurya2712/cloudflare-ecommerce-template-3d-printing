import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";
import { cn } from "@/lib/utils";

interface DetailPageSkeletonProps {
  className?: string;
  showBreadcrumbs?: boolean;
  showSidebar?: boolean;
  contentSections?: number;
}

export function DetailPageSkeleton({
  className,
  showBreadcrumbs = true,
  showSidebar = true,
  contentSections = 3
}: DetailPageSkeletonProps) {
  return (
    <div className={cn("max-w-6xl mx-auto px-6 py-20 sm:py-24", className)}>
      {/* Breadcrumbs */}
      {showBreadcrumbs && (
        <div className="mb-6">
          <div className="flex items-center gap-2 text-sm">
            <ShimmerSkeleton className="h-4 w-16" />
            <ShimmerSkeleton className="h-4 w-4" />
            <ShimmerSkeleton className="h-4 w-24" />
            <ShimmerSkeleton className="h-4 w-4" />
            <ShimmerSkeleton className="h-4 w-32" />
          </div>
        </div>
      )}

      <div className={cn("grid gap-12", showSidebar ? "lg:grid-cols-2" : "")}>
        {/* Main Content */}
        <div className="space-y-8">
          {/* Hero Section */}
          <div className="space-y-4">
            <ShimmerSkeleton className="h-6 w-24 rounded-full" />
            <ShimmerSkeleton className="h-12 w-full sm:h-14" />
            <div className="space-y-2">
              <ShimmerSkeleton className="h-4 w-full" />
              <ShimmerSkeleton className="h-4 w-3/4" />
              <ShimmerSkeleton className="h-4 w-1/2" />
            </div>
          </div>

          {/* Content Sections */}
          {Array.from({ length: contentSections }).map((_, i) => (
            <div key={i} className="space-y-4">
              <ShimmerSkeleton className="h-6 w-32" />
              <div className="space-y-2">
                <ShimmerSkeleton className="h-4 w-full" />
                <ShimmerSkeleton className="h-4 w-5/6" />
                <ShimmerSkeleton className="h-4 w-4/6" />
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        {showSidebar && (
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200/70 bg-white/95 p-6 shadow-[0_30px_80px_-45px_rgba(15,15,15,0.08)] backdrop-blur-3xl dark:border-white/10 dark:bg-slate-950/80">
              <ShimmerSkeleton className="h-5 w-20" />
              <div className="mt-4 space-y-3">
                <ShimmerSkeleton className="h-8 w-24" />
                <ShimmerSkeleton className="h-4 w-16" />
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200/70 bg-white/95 p-6 shadow-[0_24px_80px_-45px_rgba(15,15,15,0.08)] backdrop-blur-3xl dark:border-white/10 dark:bg-slate-950/80">
              <ShimmerSkeleton className="h-5 w-24" />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <ShimmerSkeleton className="h-10 w-full rounded-3xl" />
                <ShimmerSkeleton className="h-10 w-full rounded-3xl" />
                <ShimmerSkeleton className="h-10 w-full rounded-3xl" />
                <ShimmerSkeleton className="h-10 w-full rounded-3xl" />
              </div>
            </div>

            <ShimmerSkeleton className="h-12 w-full rounded-[1.75rem]" />
          </div>
        )}
      </div>
    </div>
  );
}