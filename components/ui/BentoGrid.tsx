'use client'

import { motion } from 'framer-motion'
import type { Course } from '@/lib/types'
import HeroTile from '@/components/tiles/HeroTile'
import CourseTile from '@/components/tiles/CourseTile'
import ActivityTile from '@/components/tiles/ActivityTile'

/* ── Animation variants ── */
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
}

const tile = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 280,
      damping: 24,
    },
  },
}

interface BentoGridProps {
  courses: Course[]
}

export default function BentoGrid({ courses }: BentoGridProps) {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      aria-label="Learning dashboard"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {/* Hero , spans full width on tablet, 2/3 on desktop */}
      <motion.div variants={tile} className="col-span-1 md:col-span-2">
        <HeroTile />
      </motion.div>

      {/* Activity , 1/3 on desktop, full width on tablet/mobile */}
      <motion.div variants={tile} className="col-span-1">
        <ActivityTile />
      </motion.div>

      {/* Course tiles , fetched from Supabase via RSC prop */}
      {courses.length === 0 ? (
        <motion.div
          variants={tile}
          className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center py-16 rounded-2xl border border-dashed border-white/[0.08]"
        >
          <p className="text-slate-500 text-sm">No courses found in your database.</p>
          <p className="text-slate-700 text-xs mt-1">
            Run <code className="text-cyan-700 bg-white/[0.04] px-1.5 py-0.5 rounded">supabase/seed.sql</code> to add sample data.
          </p>
        </motion.div>
      ) : (
        courses.map((course) => (
          <motion.div key={course.id} variants={tile}>
            <CourseTile course={course} />
          </motion.div>
        ))
      )}
    </motion.section>
  )
}
