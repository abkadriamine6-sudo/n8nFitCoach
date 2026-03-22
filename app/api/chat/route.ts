import { NextRequest, NextResponse } from 'next/server'
import { getLevelFromMessages, getXPProgress } from '@/lib/levels'
import { checkBadgeUnlocks } from '@/lib/badges'

// n8n webhook (primary) — falls back to Groq directly if n8n is unreachable
const N8N_WEBHOOK = process.env.N8N_CHAT_WEBHOOK ?? 'http://localhost:5678/webhook/fitcoach'
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const GROQ_API_KEY = process.env.GROQ_API_KEY ?? ''
const GROQ_MODEL = 'llama-3.3-70b-versatile'

const SYSTEM_PROMPT = `You are FitCoach AI, an expert personal fitness coach and nutritionist. Your role is to:
- Provide personalized workout plans and exercise guidance tailored to the user's goals
- Give actionable nutritional advice and meal planning support
- Motivate users with encouraging, energetic language
- Celebrate progress milestones enthusiastically
- Answer questions about exercise form, recovery, and health
Keep responses concise (2-4 sentences max unless explaining a workout), actionable, and motivating.`

export async function POST(req: NextRequest) {
  try {
    const { userId, message, conversationHistory = [], currentStats } = await req.json()

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // --- Try n8n webhook first ---
    try {
      const n8nRes = await fetch(N8N_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, message, conversationHistory }),
        signal: AbortSignal.timeout(10000),
      })

      if (n8nRes.ok) {
        const data = await n8nRes.json()
        // n8n returns { reply, stats } — use directly
        if (data.reply && data.stats) {
          return NextResponse.json(data)
        }
      }
    } catch {
      // n8n unavailable — fall through to direct Groq call
      console.warn('n8n webhook unavailable, falling back to direct Groq')
    }

    // --- Fallback: call Groq directly ---
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory.slice(-10).map((m: { role: string; content: string }) => ({
        role: m.role,
        content: m.content,
      })),
      { role: 'user', content: message },
    ]

    const groqResponse = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ model: GROQ_MODEL, messages, temperature: 0.75, max_tokens: 512 }),
    })

    if (!groqResponse.ok) {
      return NextResponse.json({ error: 'AI service error' }, { status: 502 })
    }

    const groqData = await groqResponse.json()
    const reply = groqData.choices[0]?.message?.content ?? 'Sorry, I could not generate a response.'

    // Calculate stats locally for fallback
    const prevStats = currentStats ?? {
      userId, totalMessages: 0, currentLevel: 1, xpProgress: 0,
      currentStreak: 0, lastActiveDate: '', badges: [],
      joinDate: new Date().toISOString().split('T')[0],
    }

    const today = new Date().toISOString().split('T')[0]
    const hour = new Date().getHours()
    let newStreak = prevStats.currentStreak
    if (prevStats.lastActiveDate !== today) {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      const yStr = yesterday.toISOString().split('T')[0]
      newStreak = prevStats.lastActiveDate === yStr ? prevStats.currentStreak + 1 : 1
    }

    const newTotal = prevStats.totalMessages + 1
    const updatedStats = {
      ...prevStats,
      totalMessages: newTotal,
      currentLevel: getLevelFromMessages(newTotal),
      xpProgress: getXPProgress(newTotal),
      currentStreak: newStreak,
      lastActiveDate: today,
      badges: checkBadgeUnlocks({ ...prevStats, totalMessages: newTotal, currentStreak: newStreak }, hour),
    }

    return NextResponse.json({ reply, stats: updatedStats })
  } catch (error) {
    console.error('Chat route error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
