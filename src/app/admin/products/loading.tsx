import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";

export default function AdminProductsLoading() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <ShimmerSkeleton className="h-8 w-32" />
          <ShimmerSkeleton className="h-4 w-80 mt-1" />
        </div>
        <ShimmerSkeleton className="h-10 w-32 rounded-md" />
      </div>

      {/* Products Table */}
      <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-muted text-xs uppercase">
              <tr>
                <th className="px-6 py-4">
                  <ShimmerSkeleton className="h-4 w-16" />
                </th>
                <th className="px-6 py-4">
                  <ShimmerSkeleton className="h-4 w-20" />
                </th>
                <th className="px-6 py-4">
                  <ShimmerSkeleton className="h-4 w-12" />
                </th>
                <th className="px-6 py-4">
                  <ShimmerSkeleton className="h-4 w-20" />
                </th>
                <th className="px-6 py-4 text-right">
                  <ShimmerSkeleton className="h-4 w-16" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {Array.from({ length: 8 }).map((_, i) => (
                <tr key={i} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <ShimmerSkeleton className="h-5 w-48" />
                  </td>
                  <td className="px-6 py-4">
                    <ShimmerSkeleton className="h-6 w-24 rounded-md" />
                  </td>
                  <td className="px-6 py-4">
                    <ShimmerSkeleton className="h-4 w-16" />
                  </td>
                  <td className="px-6 py-4">
                    <ShimmerSkeleton className="h-4 w-20" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <ShimmerSkeleton className="h-8 w-8 rounded-md" />
                      <ShimmerSkeleton className="h-8 w-8 rounded-md" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}