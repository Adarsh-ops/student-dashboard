'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Activity } from 'lucide-react'

/* ── Deterministic PRNG so values don't flicker between SSR and client ── */
function seededRandom(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return ((s >>> 0) / 0xffffffff)
  }
}

function buildContributions(weeks = 16, seed = 42): number[][] {
  const rand = seededRandom(seed)
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const r = rand()
      // Weight more activity toward recent weeks
      const recencyBoost = (w / weeks) * 0.25
      return r < 0.42 - recencyBoost ? 0 : Math.min(4, Math.ceil(r * 5))
    })
  )
}

const INTENSITY: Record<number, string> = {
  0: 'bg-white/[0.04]',
  1: 'bg-cyan-900/50',
  2: 'bg-cyan-700/55',
  3: 'bg-cyan-500/60',
  4: 'bg-cyan-400/80',
}

const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export default function ActivityTile() {
  const weeks = useMemo(() => buildContributions(16, 42), [])

  const totalActive = useMemo(
    () => weeks.flat().filter((v) => v > 0).length,
    [weeks]
  )

  return (
    <motion.article
      whileHover={{ scale: 1.012 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="grain tile-mesh relative rounded-2xl p-5 border border-white/[0.06] bg-[#0d0d14] overflow-hidden group"
    >
      {/* Hover reveal */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Activity size={15} className="text-cyan-400" />
            <span className="font-syne font-semibold text-white text-sm">Activity</span>
          </div>
          <span className="text-[11px] text-slate-500">
            <span className="text-cyan-400 font-semibold">{totalActive}</span> active days
          </span>
        </div>

        {/* Heatmap grid */}
        <div className="flex gap-1 overflow-x-auto pb-1">
          {/* Day labels column */}
          <div className="flex flex-col gap-1 mr-1 shrink-0">
            {DAY_LABELS.map((d, i) => (
              <span key={i} className="w-3 h-3 flex items-center justify-center text-[8px] text-slate-700">
                {i % 2 === 0 ? d : ''}
              </span>
            ))}
          </div>

          {/* Week columns */}
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1 shrink-0">
              {week.map((val, di) => (
                <motion.div
                  key={di}
                  initial={{ opacity: 0, scale: 0.3 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: (wi * 7 + di) * 0.004,
                    type: 'spring',
                    stiffness: 500,
                    damping: 22,
                  }}
                  className={`w-3 h-3 rounded-[2px] ${INTENSITY[val]} transition-colors`}
                  title={val ? `${val} session${val > 1 ? 's' : ''}` : 'No activity'}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-end gap-1 mt-3">
          <span className="text-[9px] text-slate-700 mr-0.5">Less</span>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className={`w-2.5 h-2.5 rounded-[2px] ${INTENSITY[i]}`} />
          ))}
          <span className="text-[9px] text-slate-700 ml-0.5">More</span>
        </div>
      </div>
    </motion.article>
  )
}
