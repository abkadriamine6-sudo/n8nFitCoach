export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string // ISO string
}

export interface UserStats {
  userId: string
  totalMessages: number
  currentLevel: number   // 1–10
  xpProgress: number     // 0–100 (% toward next level)
  currentStreak: number  // consecutive days
  lastActiveDate: string // ISO date string (YYYY-MM-DD)
  badges: string[]       // badge IDs unlocked
  joinDate: string       // ISO date string
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
}

export interface ChatResponse {
  reply: string
  stats: UserStats
}

export const DEFAULT_STATS: Omit<UserStats, 'userId'> = {
  totalMessages: 0,
  currentLevel: 1,
  xpProgress: 0,
  currentStreak: 0,
  lastActiveDate: '',
  badges: [],
  joinDate: new Date().toISOString().split('T')[0],
}
