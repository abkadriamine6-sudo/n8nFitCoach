import type { Badge, UserStats } from './types'

export const ALL_BADGES: Badge[] = [
  {
    id: 'first_rep',
    name: 'First Rep',
    description: 'Sent your first message',
    icon: '💪',
  },
  {
    id: 'getting_warm',
    name: 'Getting Warm',
    description: 'Sent 5 messages',
    icon: '🔥',
  },
  {
    id: 'week_warrior',
    name: 'Week Warrior',
    description: '7-day streak',
    icon: '⚔️',
  },
  {
    id: 'centurion',
    name: 'Centurion',
    description: 'Sent 100 messages',
    icon: '🏆',
  },
  {
    id: 'iron_will',
    name: 'Iron Will',
    description: '30-day streak',
    icon: '🔩',
  },
  {
    id: 'night_owl',
    name: 'Night Owl',
    description: 'Chatted after 10 PM',
    icon: '🦉',
  },
  {
    id: 'early_bird',
    name: 'Early Bird',
    description: 'Chatted before 7 AM',
    icon: '🌅',
  },
]

export function getNewlyUnlockedBadges(
  prevStats: UserStats,
  nextStats: UserStats
): Badge[] {
  return ALL_BADGES.filter(
    (b) =>
      nextStats.badges.includes(b.id) && !prevStats.badges.includes(b.id)
  )
}

export function checkBadgeUnlocks(
  stats: Omit<UserStats, 'badges'> & { badges: string[] },
  hour: number
): string[] {
  const unlocked = [...stats.badges]

  const add = (id: string) => {
    if (!unlocked.includes(id)) unlocked.push(id)
  }

  if (stats.totalMessages >= 1) add('first_rep')
  if (stats.totalMessages >= 5) add('getting_warm')
  if (stats.currentStreak >= 7) add('week_warrior')
  if (stats.totalMessages >= 100) add('centurion')
  if (stats.currentStreak >= 30) add('iron_will')
  if (hour >= 22) add('night_owl')
  if (hour < 7) add('early_bird')

  return unlocked
}
