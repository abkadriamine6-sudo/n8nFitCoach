'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import ChatPanel from '@/components/ChatPanel'
import GamificationPanel from '@/components/GamificationPanel'
import LevelUpModal from '@/components/LevelUpModal'
import { Message, UserStats, DEFAULT_STATS } from '@/lib/types'
import { getUserId } from '@/lib/uuid'

const STORAGE_KEY = 'fitcoach_stats'
const MESSAGES_KEY = 'fitcoach_messages'

function loadStats(userId: string): UserStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as UserStats
      if (parsed.userId === userId) return parsed
    }
  } catch { /* ignore */ }
  return { userId, ...DEFAULT_STATS }
}

function saveStats(stats: UserStats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats))
  } catch { /* ignore */ }
}

function loadMessages(): Message[] {
  try {
    const raw = localStorage.getItem(MESSAGES_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveMessages(messages: Message[]) {
  try {
    // Keep last 50 messages in storage
    const toSave = messages.slice(-50)
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(toSave))
  } catch { /* ignore */ }
}

export default function Home() {
  const [userId] = useState(() =>
    typeof window !== 'undefined' ? getUserId() : 'server'
  )
  const [messages, setMessages] = useState<Message[]>([])
  const [stats, setStats] = useState<UserStats>({ userId: 'loading', ...DEFAULT_STATS })
  const [isLoading, setIsLoading] = useState(false)
  const [levelUpFor, setLevelUpFor] = useState<number | null>(null)
  const [hydrated, setHydrated] = useState(false)
  const prevLevelRef = useRef<number>(1)

  // Hydrate from localStorage on mount
  useEffect(() => {
    const id = getUserId()
    const savedStats = loadStats(id)
    const savedMessages = loadMessages()
    setStats(savedStats)
    setMessages(savedMessages)
    prevLevelRef.current = savedStats.currentLevel
    setHydrated(true)
  }, [])

  const sendMessage = useCallback(async (text: string) => {
    if (isLoading) return

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    }

    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setIsLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          message: text,
          conversationHistory: messages.slice(-10),
          currentStats: stats,
        }),
      })

      if (!res.ok) throw new Error('Request failed')

      const data = await res.json()

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toISOString(),
      }

      const finalMessages = [...updatedMessages, assistantMessage]
      setMessages(finalMessages)
      saveMessages(finalMessages)

      // Update stats
      const newStats: UserStats = { ...data.stats, userId }
      setStats(newStats)
      saveStats(newStats)

      // Trigger level-up modal if level increased
      if (newStats.currentLevel > prevLevelRef.current) {
        setLevelUpFor(newStats.currentLevel)
      }
      prevLevelRef.current = newStats.currentLevel

    } catch {
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'Sorry, something went wrong. Please try again.',
        timestamp: new Date().toISOString(),
      }
      const finalMessages = [...updatedMessages, errorMessage]
      setMessages(finalMessages)
      saveMessages(finalMessages)
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, messages, stats, userId])

  if (!hydrated) {
    return (
      <div className="flex h-screen items-center justify-center bg-bg-base">
        <div className="flex items-center gap-3 text-muted">
          <div className="w-5 h-5 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
          <span className="text-sm font-body">Loading FitCoach AI...</span>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="flex flex-col h-screen bg-bg-base overflow-hidden">
        {/* Header */}
        <header className="flex-shrink-0 flex items-center justify-between px-6 py-3.5 border-b border-border bg-bg-surface z-10">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center">
              <span className="text-sm">💪</span>
            </div>
            <div>
              <h1 className="text-sm font-display font-bold text-white tracking-tight leading-none">
                FitCoach <span className="text-accent">AI</span>
              </h1>
              <p className="text-[10px] text-muted font-body leading-none mt-0.5">
                Powered by Groq
              </p>
            </div>
          </div>

          {/* Status indicator */}
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[11px] text-muted font-body">Online</span>
          </div>
        </header>

        {/* Main split layout */}
        <div className="flex flex-1 min-h-0">
          {/* Chat — 65% on desktop */}
          <main className="flex-1 min-w-0">
            <ChatPanel
              messages={messages}
              isLoading={isLoading}
              onSend={sendMessage}
            />
          </main>

          {/* Gamification sidebar — 280px fixed on desktop, hidden on mobile */}
          <div className="hidden md:block w-72 flex-shrink-0">
            <GamificationPanel stats={stats} />
          </div>
        </div>

        {/* Mobile stats bar (visible only on small screens) */}
        <div className="md:hidden flex-shrink-0 flex items-center gap-4 px-4 py-2 border-t border-border bg-bg-surface text-xs font-body">
          <span className="text-muted">Lvl <span className="text-accent font-semibold">{stats.currentLevel}</span></span>
          <div className="flex-1 h-1 bg-bg-elevated rounded-full overflow-hidden">
            <div
              className="h-full bg-accent rounded-full transition-all duration-700"
              style={{ width: `${stats.xpProgress}%` }}
            />
          </div>
          <span className="text-muted">🔥 {stats.currentStreak}</span>
          <span className="text-muted">{stats.badges.length} badges</span>
        </div>
      </div>

      {/* Level-up modal */}
      <LevelUpModal
        level={levelUpFor ?? 1}
        show={levelUpFor !== null}
        onDismiss={() => setLevelUpFor(null)}
      />
    </>
  )
}
