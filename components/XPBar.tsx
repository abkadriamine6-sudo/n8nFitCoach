'use client'

interface XPBarProps {
  progress: number // 0–100
  level: number
}

export default function XPBar({ progress, level }: XPBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs text-muted font-body tracking-wide uppercase">XP Progress</span>
        <span className="text-xs text-muted font-body">{Math.round(progress)}%</span>
      </div>
      <div className="h-1.5 bg-bg-elevated rounded-full overflow-hidden border border-border">
        <div
          className="h-full bg-accent rounded-full transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      {level < 10 && (
        <p className="text-[11px] text-muted/60 font-body">
          {10 - Math.round(progress / 10)} messages to next level
        </p>
      )}
    </div>
  )
}
