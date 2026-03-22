'use client'

import { Message } from '@/lib/types'

interface MessageBubbleProps {
  message: Message
}

function formatTime(ts: string) {
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <div
      className={`flex items-end gap-3 animate-slide-up ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar — only for assistant */}
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mb-0.5">
          <span className="text-[11px] font-display font-bold text-accent">FC</span>
        </div>
      )}

      {/* Bubble */}
      <div className={`group max-w-[78%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        <div
          className={`
            px-4 py-3 rounded-2xl text-sm font-body leading-relaxed
            ${isUser
              ? 'bg-accent/10 border border-accent/20 text-white rounded-br-sm'
              : 'bg-bg-elevated border border-border text-white rounded-bl-sm'
            }
          `}
        >
          {message.content}
        </div>
        {/* Timestamp on hover */}
        <span className="text-[10px] text-muted/50 px-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  )
}
