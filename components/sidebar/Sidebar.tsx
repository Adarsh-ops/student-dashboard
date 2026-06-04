'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Settings,
  ChevronLeft,
  Zap,
  Bell,
} from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'courses',   label: 'Courses',   icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'alerts',    label: 'Alerts',    icon: Bell },
  { id: 'settings',  label: 'Settings',  icon: Settings },
] as const

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [active, setActive] = useState<string>('dashboard')

  // Auto-collapse on tablet (< 1024 px), expand on desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    setCollapsed(!mq.matches)

    const handler = (e: MediaQueryListEvent) => setCollapsed(!e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return (
    <motion.nav
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ type: 'spring', stiffness: 280, damping: 30 }}
      className="hidden md:flex flex-col h-full bg-[#0d0d14] border-r border-white/[0.06] shrink-0 overflow-hidden"
      aria-label="Main navigation"
    >
      {/* ── Logo ── */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-white/[0.04] shrink-0">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500/25 to-violet-500/25 border border-cyan-500/20 flex items-center justify-center shrink-0">
          <Zap size={14} className="text-cyan-400" fill="currentColor" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.15 }}
              className="overflow-hidden"
            >
              <p className="font-syne font-bold text-white text-sm tracking-[0.18em] leading-none">
                NEXUS
              </p>
              <p className="text-[10px] text-slate-600 tracking-widest mt-0.5">LEARNING</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Nav items ── */}
      <div className="flex flex-col gap-0.5 p-3 flex-1">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id
          return (
            <button
              key={id}
              onClick={() => setActive(id)}
              aria-current={isActive ? 'page' : undefined}
              title={collapsed ? label : undefined}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-left w-full ${
                collapsed ? 'justify-center' : ''
              }`}
            >
              {/* Animated background highlight */}
              {isActive && (
                <motion.div
                  layoutId="nav-active-bg"
                  className="absolute inset-0 bg-cyan-500/10 rounded-xl"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              {isActive && (
                <motion.div
                  layoutId="nav-active-border"
                  className="absolute inset-0 rounded-xl border border-cyan-500/25"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}

              <Icon
                size={17}
                className={`relative z-10 shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-cyan-400' : 'text-slate-500'
                }`}
              />

              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.1 }}
                    className={`relative z-10 text-sm font-medium whitespace-nowrap overflow-hidden transition-colors duration-150 ${
                      isActive ? 'text-cyan-300' : 'text-slate-400'
                    }`}
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          )
        })}
      </div>

      {/* ── Collapse toggle ── */}
      <div className="p-3 border-t border-white/[0.04] shrink-0">
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="flex items-center gap-2 w-full p-2.5 rounded-xl text-slate-500 hover:text-slate-300 hover:bg-white/[0.04] transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <motion.div
            animate={{ rotate: collapsed ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="shrink-0"
          >
            <ChevronLeft size={16} />
          </motion.div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs"
              >
                Collapse
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.nav>
  )
}
