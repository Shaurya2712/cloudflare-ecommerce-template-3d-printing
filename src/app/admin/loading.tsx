export default function AdminLoading() {
  return (
    <div className="min-h-[70vh] px-6 py-20 sm:px-12">
      <div className="animate-pulse space-y-6">
        <div className="h-12 w-1/3 rounded-full bg-black/10" />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-40 rounded-[2rem] bg-black/5" />
          ))}
        </div>
        <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <div className="h-72 rounded-[2rem] bg-black/5" />
          <div className="h-72 rounded-[2rem] bg-black/5" />
        </div>
      </div>
    </div>
  );
}
