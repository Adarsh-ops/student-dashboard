import { Suspense } from 'react'
import Sidebar from '@/components/sidebar/Sidebar'
import BottomNav from '@/components/sidebar/BottomNav'
import BentoGrid from '@/components/ui/BentoGrid'
import { SkeletonGrid } from '@/components/tiles/SkeletonTiles'
import { getCourses } from '@/lib/supabase'

/**
 * Async Server Component , fetches Supabase data on the server.
 * Wrapped in <Suspense> so skeleton loaders show while loading.
 */
async function CourseDashboard() {
  const courses = await getCourses()
  return <BentoGrid courses={courses} />
}

export default function Home() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#040407]">
      {/* Sidebar: hidden on mobile, shown md+ */}
      <Sidebar />

      {/* Main scrollable content */}
      <main className="flex-1 overflow-y-auto" role="main">
        <div className="p-4 md:p-6 pb-24 md:pb-6">
          <Suspense fallback={<SkeletonGrid />}>
            {/* @ts-expect-error , async Server Component, valid in Next.js 14 */}
            <CourseDashboard />
          </Suspense>
        </div>
      </main>

      {/* Bottom nav: shown on mobile only */}
      <BottomNav />
    </div>
  )
}
