import { ShimmerSkeleton } from "@/components/ui/shimmer-skeleton";

export default function AdminCategoriesLoading() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <ShimmerSkeleton className="h-8 w-32" />
          <ShimmerSkeleton className="h-4 w-64 mt-1" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Categories Table */}
        <div className="lg:col-span-2 bg-card border rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-muted text-xs uppercase">
              <tr>
                <th className="px-6 py-4">
                  <ShimmerSkeleton className="h-4 w-24" />
                </th>
                <th className="px-6 py-4">
                  <ShimmerSkeleton className="h-4 w-16" />
                </th>
                <th className="px-6 py-4 text-center">
                  <ShimmerSkeleton className="h-4 w-16" />
                </th>
                <th className="px-6 py-4 text-right">
                  <ShimmerSkeleton className="h-4 w-12" />
                </th>
                <th className="px-6 py-4 text-right">
                  <ShimmerSkeleton className="h-4 w-16" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="hover:bg-muted/30 transition-colors text-sm">
                  <td className="px-6 py-4">
                    <ShimmerSkeleton className="h-5 w-32" />
                  </td>
                  <td className="px-6 py-4">
                    <ShimmerSkeleton className="h-4 w-24" />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <ShimmerSkeleton className="h-6 w-8 rounded-full" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <ShimmerSkeleton className="h-7 w-16 rounded-full" />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <ShimmerSkeleton className="h-7 w-7 rounded-full" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Category Form */}
        <div className="bg-card border rounded-xl p-6 shadow-sm h-fit">
          <div className="flex items-center gap-2 mb-4">
            <ShimmerSkeleton className="h-6 w-40" />
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <ShimmerSkeleton className="h-4 w-12" />
              <ShimmerSkeleton className="h-10 w-full rounded-md" />
            </div>
            <ShimmerSkeleton className="h-10 w-full rounded-md mt-2" />
          </div>
        </div>
      </div>
    </div>
  );
}