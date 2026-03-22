const LEVEL_NAMES: Record<number, string> = {
  1: 'Rookie',
  2: 'Warm Up',
  3: 'Active',
  4: 'Consistent',
  5: 'Driven',
  6: 'Athlete',
  7: 'Iron Will',
  8: 'Champion',
  9: 'Elite',
  10: 'FitCoach Legend',
}

const MESSAGES_PER_LEVEL = 10
const MAX_LEVEL = 10

export function getLevelFromMessages(count: number): number {
  const level = Math.floor(count / MESSAGES_PER_LEVEL) + 1
  return Math.min(level, MAX_LEVEL)
}

// Returns 0–100 representing progress toward next level
export function getXPProgress(count: number): number {
  if (getLevelFromMessages(count) >= MAX_LEVEL) return 100
  const messagesIntoCurrentLevel = count % MESSAGES_PER_LEVEL
  return (messagesIntoCurrentLevel / MESSAGES_PER_LEVEL) * 100
}

export function getLevelName(level: number): string {
  return LEVEL_NAMES[level] ?? 'FitCoach Legend'
}

export function getMessagesForLevel(level: number): number {
  return (level - 1) * MESSAGES_PER_LEVEL
}

export function getMessagesForNextLevel(level: number): number {
  return level * MESSAGES_PER_LEVEL
}

export { MESSAGES_PER_LEVEL, MAX_LEVEL }
