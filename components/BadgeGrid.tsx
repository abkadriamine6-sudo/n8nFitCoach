'use client'

import { useState } from 'react'
import { ALL_BADGES } from '@/lib/badges'

interface BadgeGridProps {
  unlockedIds: string[]
}

export default function BadgeGrid({ unlockedIds }: BadgeGridProps) {
  const [tooltip, setTooltip] = useState<string | null>(null)

  return (
    <div>
      <h3 className="text-xs font-body text-muted tracking-wide uppercase mb-3">Badges</h3>
      <div className="grid grid-cols-4 gap-2">
        {ALL_BADGES.map((badge) => {
          const unlocked = unlockedIds.includes(badge.id)
          return (
            <button
              key={badge.id}
              className={`
                relative flex flex-col items-center justify-center p-2 rounded-lg aspect-square
                border transition-all duration-200 outline-none
                focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-bg-surface
                ${unlocked
                  ? 'bg-bg-elevated border-accent/30 shadow-accent-sm cursor-default'
                  : 'bg-bg-base border-border opacity-40 grayscale cursor-default'
                }
              `}
              onMouseEnter={() => setTooltip(badge.id)}
              onMouseLeave={() => setTooltip(null)}
              aria-label={`${badge.name}: ${badge.description}${unlocked ? ' (unlocked)' : ' (locked)'}`}
            >
              <span className="text-lg leading-none">{badge.icon}</span>

              {/* Tooltip */}
              {tooltip === badge.id && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-32 pointer-events-none animate-fade-in">
                  <div className="bg-bg-elevated border border-border rounded-md px-2.5 py-2 shadow-lg">
                    <p className="text-[11px] font-display font-semibold text-white leading-tight">{badge.name}</p>
                    <p className="text-[10px] text-muted leading-tight mt-0.5">{badge.description}</p>
                  </div>
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
