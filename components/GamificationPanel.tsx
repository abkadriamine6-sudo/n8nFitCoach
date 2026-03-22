'use client'

import { UserStats } from '@/lib/types'
import { getLevelName } from '@/lib/levels'
import XPBar from './XPBar'
import StreakDisplay from './StreakDisplay'
import BadgeGrid from './BadgeGrid'

interface GamificationPanelProps {
  stats: UserStats
}

export default function GamificationPanel({ stats }: GamificationPanelProps) {
  const levelName = getLevelName(stats.currentLevel)
  const today = new Date().toISOString().split('T')[0]
  const isActiveToday = stats.lastActiveDate === today

  return (
    <aside className="flex flex-col h-full bg-bg-surface border-l border-border overflow-hidden">
      {/* Level header */}
      <div className="px-5 py-5 border-b border-border bg-bg-elevated flex-shrink-0">
        <div className="flex items-center gap-4">
          {/* Level circle */}
          <div className="relative flex-shrink-0">
            <div className="w-14 h-14 rounded-full border-2 border-accent flex items-center justify-center shadow-accent-sm bg-bg-base">
              <span className="text-lg font-display font-bold text-accent leading-none">
                {stats.currentLevel}
              </span>
            </div>
          </div>

          {/* Level info */}
          <div className="min-w-0">
            <p className="text-[11px] text-muted font-body tracking-widest uppercase mb-0.5">
              Level {stats.currentLevel}
            </p>
            <h2 className="text-base font-display font-bold text-white leading-tight truncate">
              {levelName}
            </h2>
            <p className="text-[11px] text-muted font-body mt-0.5">
              {stats.totalMessages} messages total
            </p>
          </div>
        </div>

        {/* XP bar */}
        <div className="mt-4">
          <XPBar progress={stats.xpProgress} level={stats.currentLevel} />
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5 scrollbar-hide">
        {/* Streak */}
        <div>
          <h3 className="text-xs font-body text-muted tracking-wide uppercase mb-2">Daily Streak</h3>
          <StreakDisplay streak={stats.currentStreak} isActive={isActiveToday} />
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Badges */}
        <BadgeGrid unlockedIds={stats.badges} />

        {/* Stats footer */}
        <div className="border-t border-border pt-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-bg-elevated rounded-lg p-3 border border-border">
              <p className="text-[11px] text-muted font-body uppercase tracking-wide">Messages</p>
              <p className="text-xl font-display font-bold text-white mt-0.5">{stats.totalMessages}</p>
            </div>
            <div className="bg-bg-elevated rounded-lg p-3 border border-border">
              <p className="text-[11px] text-muted font-body uppercase tracking-wide">Badges</p>
              <p className="text-xl font-display font-bold text-white mt-0.5">{stats.badges.length}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
