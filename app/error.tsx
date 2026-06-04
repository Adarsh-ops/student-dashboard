'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, RefreshCw } from 'lucide-react'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('[Dashboard Error]', error)
  }, [error])

  const isSupabaseError =
    error.message.includes('Supabase') || error.message.includes('environment variables')

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="flex flex-col items-center justify-center min-h-[400px] gap-5 px-4 text-center"
    >
      <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
        <AlertTriangle size={22} className="text-red-400" />
      </div>

      <div>
        <h2 className="font-syne font-bold text-white text-lg mb-2">
          Something went wrong
        </h2>
        <p className="text-sm text-slate-500 max-w-sm">
          {isSupabaseError
            ? 'Could not connect to the database. Check that your NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set correctly.'
            : 'An unexpected error occurred while loading your dashboard.'}
        </p>
        {error.digest && (
          <p className="mt-2 text-xs text-slate-700 font-mono">
            Error ID: {error.digest}
          </p>
        )}
      </div>

      <button
        onClick={reset}
        className="flex items-center gap-2 px-5 py-2.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl text-sm hover:bg-cyan-500/20 transition-colors"
      >
        <RefreshCw size={14} />
        Try again
      </button>
    </motion.div>
  )
}
