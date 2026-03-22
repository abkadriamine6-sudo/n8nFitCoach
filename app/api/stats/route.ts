import { NextRequest, NextResponse } from 'next/server'
import { DEFAULT_STATS } from '@/lib/types'

export async function GET(req: NextRequest) {
  const userId = req.nextUrl.searchParams.get('userId')

  if (!userId) {
    return NextResponse.json({ error: 'userId required' }, { status: 400 })
  }

  const n8nWebhook = process.env.N8N_STATS_WEBHOOK
  if (n8nWebhook) {
    try {
      const res = await fetch(`${n8nWebhook}?userId=${userId}`, {
        signal: AbortSignal.timeout(3000),
      })
      if (res.ok) {
        const data = await res.json()
        return NextResponse.json(data)
      }
    } catch {
      // Fall through to default
    }
  }

  // Return default stats for new users
  return NextResponse.json({ userId, ...DEFAULT_STATS })
}
