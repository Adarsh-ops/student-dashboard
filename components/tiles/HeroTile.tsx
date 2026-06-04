'use client'

import { motion } from 'framer-motion'
import { Flame, Clock, TrendingUp } from 'lucide-react'

const STREAK = 14
const HOURS_TODAY = 2.5
const WEEKLY_GOAL_PCT = 80

export default function HeroTile() {
  return (
    <motion.article
      whileHover={{ scale: 1.012 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="grain tile-mesh relative min-h-[200px] h-full rounded-2xl p-6 border border-white/[0.06] bg-[#0d0d14] overflow-hidden flex flex-col justify-between group"
    >
      {/* Hover gradient reveal */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/8 via-transparent to-violet-500/8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Ambient orbs */}
      <div className="absolute -top-10 -right-10 w-44 h-44 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-violet-500/6 rounded-full blur-2xl pointer-events-none" />

      {/* Top content */}
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-glow" />
          <span className="text-[10px] font-semibold text-slate-500 tracking-[0.12em] uppercase">
            Active session
          </span>
        </div>

        <p className="text-slate-500 text-sm mb-1">Good morning,</p>
        <h1 className="font-syne font-extrabold text-white text-3xl md:text-4xl leading-tight">
          Welcome back,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300">
            Adarsh
          </span>{' '}
          <span className="inline-block animate-wave">👋</span>
        </h1>
      </div>

      {/* Stats pills */}
      <div className="relative z-10 flex flex-wrap items-center gap-2 mt-4">
        <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2">
          <Flame size={13} className="text-orange-400" />
          <span className="text-orange-200 text-xs font-semibold">{STREAK} day streak</span>
        </div>
        <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] rounded-full px-4 py-2">
          <Clock size={13} className="text-slate-400" />
          <span className="text-slate-300 text-xs">{HOURS_TODAY}h today</span>
        </div>
        <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.07] rounded-full px-4 py-2">
          <TrendingUp size={13} className="text-emerald-400" />
          <span className="text-slate-300 text-xs">{WEEKLY_GOAL_PCT}% weekly goal</span>
        </div>
      </div>
    </motion.article>
  )
}
