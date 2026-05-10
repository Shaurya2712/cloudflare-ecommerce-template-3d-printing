import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";
import { cn } from "@/lib/utils";

interface TableSkeletonProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export function TableSkeleton({ rows = 5, columns = 4, className }: TableSkeletonProps) {
  return (
    <div className={cn("bg-card border rounded-xl overflow-hidden shadow-sm", className)}>
      <table className="w-full text-left">
        <thead className="bg-muted text-xs uppercase">
          <tr>
            {Array.from({ length: columns }).map((_, i) => (
              <th key={i} className="px-6 py-4">
                <ShimmerSkeleton className="h-4 w-16" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-muted/30 transition-colors text-sm">
              {Array.from({ length: columns }).map((_, colIndex) => (
                <td key={colIndex} className="px-6 py-4">
                  <ShimmerSkeleton className={cn(
                    "h-5",
                    colIndex === 0 ? "w-32" : colIndex === columns - 1 ? "w-16" : "w-20"
                  )} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}