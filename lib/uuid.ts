const STORAGE_KEY = 'fitcoach_user_id'

export function getUserId(): string {
  if (typeof window === 'undefined') return 'server'

  let id = localStorage.getItem(STORAGE_KEY)
  if (!id) {
    // Simple UUID v4 without the uuid package to avoid SSR issues
    id = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0
      const v = c === 'x' ? r : (r & 0x3) | 0x8
      return v.toString(16)
    })
    localStorage.setItem(STORAGE_KEY, id)
  }
  return id
}
