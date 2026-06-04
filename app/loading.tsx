import { SkeletonGrid } from '@/components/tiles/SkeletonTiles'

export default function Loading() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#040407]">
      {/* Sidebar ghost */}
      <div className="hidden md:flex w-60 bg-[#0d0d14] border-r border-white/[0.06] shrink-0" />

      {/* Content skeleton */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <SkeletonGrid />
      </main>
    </div>
  )
}
