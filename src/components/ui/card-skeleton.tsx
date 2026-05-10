import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";
import { cn } from "@/lib/utils";

interface CardSkeletonProps {
  className?: string;
  showIcon?: boolean;
  showBadge?: boolean;
}

export function CardSkeleton({ className, showIcon = false, showBadge = false }: CardSkeletonProps) {
  return (
    <div className={cn(
      "rounded-[2rem] border border-white/20 bg-white/90 p-6 shadow-[0_24px_70px_-40px_rgba(15,15,15,0.4)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80",
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          {showIcon && <ShimmerSkeleton className="h-6 w-6 rounded" />}
          <ShimmerSkeleton className="h-4 w-24" />
          <ShimmerSkeleton className="h-8 w-16" />
          <ShimmerSkeleton className="h-4 w-32" />
        </div>
        {showBadge && (
          <ShimmerSkeleton className="h-6 w-16 rounded-full" />
        )}
      </div>
    </div>
  );
}