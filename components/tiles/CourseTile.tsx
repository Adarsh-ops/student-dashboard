'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import * as LucideIcons from 'lucide-react'
import type { LucideProps } from 'lucide-react'
import type { Course } from '@/lib/types'

/* ── Dynamic icon from Supabase icon_name field ── */
function DynamicIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = (LucideIcons as Record<string, React.ComponentType<LucideProps>>)[name]
  if (!Icon || typeof Icon !== 'function') {
    return <LucideIcons.BookOpen {...props} />
  }
  return <Icon {...props} />
}

/* ── Progress colour based on completion ── */
function progressGradient(pct: number): string {
  if (pct >= 75) return 'from-emerald-500 to-teal-400'
  if (pct >= 50) return 'from-cyan-500 to-sky-400'
  if (pct >= 25) return 'from-violet-500 to-purple-400'
  return 'from-amber-500 to-orange-400'
}

interface Props {
  course: Course
}

export default function CourseTile({ course }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const grad = progressGradient(course.progress)

  return (
    <motion.article
      ref={ref}
      whileHover={{ scale: 1.025 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="grain tile-mesh relative rounded-2xl p-5 border border-white/[0.06] bg-[#0d0d14] overflow-hidden group cursor-pointer"
    >
      {/* Hover border glow , using box-shadow so no layout shift */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        style={{ boxShadow: 'inset 0 0 0 1px rgba(34,211,238,0.28)' }}
      />

      {/* Gradient reveal on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative z-10">
        {/* Icon + percentage */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/10 border border-white/[0.08] flex items-center justify-center">
            <DynamicIcon name={course.icon_name} size={18} className="text-cyan-400" />
          </div>
          <span className="text-[11px] font-semibold tabular-nums text-slate-500 mt-0.5">
            {course.progress}%
          </span>
        </div>

        {/* Title */}
        <h3 className="font-syne font-semibold text-white text-sm leading-snug mb-4 line-clamp-2">
          {course.title}
        </h3>

        {/* Animated progress bar , uses scaleX so no layout repaint */}
        <div className="space-y-1.5">
          <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: course.progress / 100 } : { scaleX: 0 }}
              transition={{
                duration: 1.3,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.25,
              }}
              style={{ transformOrigin: 'left' }}
              className={`h-full w-full rounded-full bg-gradient-to-r ${grad}`}
            />
          </div>
          <p className="text-[10px] text-slate-600">
            {course.progress === 100 ? '✓ Completed' : 'In progress'}
          </p>
        </div>
      </div>
    </motion.article>
  )
}
