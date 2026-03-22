'use client'

import { useEffect, useRef, useState } from 'react'
import { Message } from '@/lib/types'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'

interface ChatPanelProps {
  messages: Message[]
  isLoading: boolean
  onSend: (message: string) => void
  disabled?: boolean
}

const SUGGESTIONS = [
  'Create a workout plan for beginners',
  'Best exercises for fat loss?',
  'How much protein should I eat?',
  'Help me stay motivated',
]

export default function ChatPanel({ messages, isLoading, onSend, disabled }: ChatPanelProps) {
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const isEmpty = messages.length === 0

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || isLoading || disabled) return
    onSend(trimmed)
    setInput('')
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e as unknown as React.FormEvent)
    }
  }

  return (
    <div className="flex flex-col h-full bg-bg-base">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5 scrollbar-hide">
        {isEmpty ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center h-full text-center px-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mb-5 shadow-accent-sm">
              <span className="text-2xl">💪</span>
            </div>
            <h2 className="text-xl font-display font-bold text-white mb-2">
              Ready to crush your goals?
            </h2>
            <p className="text-sm text-muted font-body max-w-xs leading-relaxed">
              Ask me anything about workouts, nutrition, or staying motivated.
            </p>

            {/* Suggestion chips */}
            <div className="mt-6 flex flex-col gap-2 w-full max-w-sm">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => { onSend(s) }}
                  className="text-left text-sm font-body text-muted px-4 py-2.5 rounded-lg
                    bg-bg-elevated border border-border hover:border-accent/40 hover:text-white
                    transition-all duration-150 outline-none
                    focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} />
            ))}
            {isLoading && <TypingIndicator />}
          </>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="flex-shrink-0 px-4 py-4 border-t border-border bg-bg-surface">
        <form onSubmit={handleSubmit} className="flex items-end gap-3">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your fitness coach..."
            rows={1}
            disabled={isLoading || disabled}
            className="
              flex-1 resize-none bg-bg-elevated border border-border rounded-xl
              px-4 py-3 text-sm font-body text-white placeholder:text-muted/50
              leading-relaxed max-h-32 overflow-y-auto scrollbar-hide
              focus:outline-none focus:border-accent/50 focus:shadow-accent-sm
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-150
            "
            style={{ height: 'auto' }}
            onInput={(e) => {
              const t = e.currentTarget
              t.style.height = 'auto'
              t.style.height = `${Math.min(t.scrollHeight, 128)}px`
            }}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading || disabled}
            className="
              flex-shrink-0 w-11 h-11 rounded-xl bg-accent
              flex items-center justify-center
              hover:bg-accent-dim active:scale-95
              disabled:opacity-30 disabled:cursor-not-allowed disabled:active:scale-100
              transition-all duration-150 outline-none
              focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-surface
              shadow-accent-sm hover:shadow-accent-md
            "
            aria-label="Send message"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 8L2 2L5 8L2 14L14 8Z" fill="white" />
            </svg>
          </button>
        </form>
        <p className="text-[10px] text-muted/40 text-center font-body mt-2">
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  )
}
