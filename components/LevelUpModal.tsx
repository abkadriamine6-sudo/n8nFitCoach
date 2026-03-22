'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getLevelName } from '@/lib/levels'

interface LevelUpModalProps {
  level: number
  show: boolean
  onDismiss: () => void
}

export default function LevelUpModal({ level, show, onDismiss }: LevelUpModalProps) {
  // Auto-dismiss after 3.5s
  useEffect(() => {
    if (!show) return
    const t = setTimeout(onDismiss, 3500)
    return () => clearTimeout(t)
  }, [show, onDismiss])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={onDismiss}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Card */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="relative z-10 flex flex-col items-center text-center px-10 py-10 max-w-xs w-full
              bg-bg-surface border border-accent/30 rounded-2xl shadow-accent-lg"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Glow ring */}
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-accent/20 to-transparent pointer-events-none" />

            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20, delay: 0.1 }}
              className="w-20 h-20 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center mb-5 shadow-accent-md"
            >
              <span className="text-4xl font-display font-bold text-accent">{level}</span>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <p className="text-xs font-body text-accent tracking-[0.2em] uppercase mb-1">Level Up!</p>
              <h2 className="text-2xl font-display font-bold text-white leading-tight">
                {getLevelName(level)}
              </h2>
              <p className="text-sm text-muted font-body mt-2">
                You&apos;re crushing it. Keep going! 💪
              </p>
            </motion.div>

            {/* Dismiss hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-[10px] text-muted/40 font-body mt-6"
            >
              Click anywhere to continue
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
