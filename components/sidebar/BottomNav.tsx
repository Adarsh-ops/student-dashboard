'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, BookOpen, BarChart2, Settings } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home',     icon: LayoutDashboard },
  { id: 'courses',   label: 'Courses',  icon: BookOpen },
  { id: 'analytics', label: 'Stats',    icon: BarChart2 },
  { id: 'settings',  label: 'Settings', icon: Settings },
] as const

export default function BottomNav() {
  const [active, setActive] = useState<string>('dashboard')

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="bg-[#0d0d14]/95 backdrop-blur-xl border-t border-white/[0.06]">
        <div className="flex items-center justify-around px-2 pb-safe">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = active === id
            return (
              <button
                key={id}
                onClick={() => setActive(id)}
                aria-current={isActive ? 'page' : undefined}
                className="relative flex flex-col items-center gap-1 px-5 py-3"
              >
                {isActive && (
                  <motion.div
                    layoutId="bottom-nav-active"
                    className="absolute inset-0 bg-cyan-500/10 rounded-xl"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon
                  size={18}
                  className={`relative z-10 transition-colors ${
                    isActive ? 'text-cyan-400' : 'text-slate-500'
                  }`}
                />
                <span
                  className={`relative z-10 text-[10px] font-medium transition-colors ${
                    isActive ? 'text-cyan-300' : 'text-slate-500'
                  }`}
                >
                  {label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
