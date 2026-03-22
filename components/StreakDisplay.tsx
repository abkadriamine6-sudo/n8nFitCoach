'use client'

interface StreakProps {
  streak: number
  isActive: boolean // active if chatted today
}

export default function StreakDisplay({ streak, isActive }: StreakProps) {
  return (
    <div className="flex items-center gap-3 py-3 px-4 rounded-lg bg-bg-elevated border border-border">
      <span
        className={`text-2xl leading-none select-none ${isActive ? 'animate-pulse-flame' : 'opacity-40 grayscale'}`}
      >
        🔥
      </span>
      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-display font-bold text-white leading-none">{streak}</span>
          <span className="text-xs text-muted font-body">
            {streak === 1 ? 'day' : 'days'}
          </span>
        </div>
        <p className="text-[11px] text-muted/70 font-body mt-0.5">
          {isActive ? 'Keep it up!' : 'Chat today to continue'}
        </p>
      </div>
    </div>
  )
}
