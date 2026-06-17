export default function SkeletonCarCard() {
  return (
    <div className="group relative overflow-hidden rounded-[2rem] border border-white/5 bg-white/[0.02] shadow-2xl backdrop-blur-md">
      {/* Skeleton for Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-white/5 animate-pulse">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      <div className="relative space-y-6 p-6 sm:p-8">
        {/* Skeleton for Title and Badge */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3 flex-1">
            <div className="h-6 w-2/3 rounded-md bg-white/10 animate-pulse" />
            <div className="h-4 w-1/3 rounded-md bg-white/5 animate-pulse" />
          </div>
          <div className="h-8 w-20 rounded-full bg-cyan-300/10 animate-pulse" />
        </div>

        {/* Skeleton for Specs */}
        <div className="grid grid-cols-2 gap-3 py-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-2 rounded-xl bg-white/[0.03] p-3 animate-pulse">
              <div className="h-5 w-5 rounded bg-white/10" />
              <div className="h-4 w-16 rounded bg-white/5" />
            </div>
          ))}
        </div>

        {/* Skeleton for Price and Button */}
        <div className="flex items-center justify-between gap-4 border-t border-white/5 pt-6">
          <div className="space-y-2">
            <div className="h-3 w-12 rounded bg-white/5 animate-pulse" />
            <div className="flex items-baseline gap-1">
              <div className="h-7 w-16 rounded bg-white/10 animate-pulse" />
              <div className="h-4 w-8 rounded bg-white/5 animate-pulse" />
            </div>
          </div>
          <div className="h-12 w-32 rounded-full bg-cyan-300/20 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
