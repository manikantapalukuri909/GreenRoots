export default function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-sage-soft/40 overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-cream-dark" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between">
          <div className="h-3 w-24 bg-cream-dark rounded" />
          <div className="h-3 w-12 bg-cream-dark rounded" />
        </div>
        <div className="h-5 w-3/4 bg-cream-dark rounded" />
        <div className="space-y-1.5">
          <div className="h-3 w-full bg-cream-dark rounded" />
          <div className="h-3 w-5/6 bg-cream-dark rounded" />
        </div>
        <div className="flex gap-2">
          <div className="h-5 w-20 bg-cream-dark rounded" />
          <div className="h-5 w-16 bg-cream-dark rounded" />
        </div>
        <div className="pt-3 border-t border-cream-dark flex items-center justify-between">
          <div className="h-6 w-16 bg-cream-dark rounded" />
          <div className="h-9 w-20 bg-cream-dark rounded-xl" />
        </div>
      </div>
    </div>
  );
}
