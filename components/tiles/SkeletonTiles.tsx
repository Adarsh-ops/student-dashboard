import { cn } from '@/lib/utils'

interface SkeletonTileProps {
  className?: string
}

function SkeletonTile({ className }: SkeletonTileProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'rounded-2xl border border-white/[0.04] bg-[#0d0d14] skeleton-shimmer',
        className
      )}
    />
  )
}

function SkeletonCourseCard() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-white/[0.04] bg-[#0d0d14] p-5 space-y-4 skeleton-shimmer"
    >
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl bg-white/[0.04]" />
        <div className="w-8 h-3 rounded-full bg-white/[0.04]" />
      </div>
      <div className="space-y-2">
        <div className="w-4/5 h-3.5 rounded-full bg-white/[0.04]" />
        <div className="w-3/5 h-3.5 rounded-full bg-white/[0.04]" />
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.04]" />
    </div>
  )
}

export function SkeletonGrid() {
  return (
    <section
      aria-label="Loading dashboard content"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {/* Hero skeleton */}
      <SkeletonTile className="md:col-span-2 h-[200px]" />

      {/* Activity skeleton */}
      <SkeletonTile className="h-[200px]" />

      {/* Course skeletons */}
      <SkeletonCourseCard />
      <SkeletonCourseCard />
      <SkeletonCourseCard />
      <SkeletonCourseCard />
    </section>
  )
}
