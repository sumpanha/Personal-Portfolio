import { useContext } from 'react'
import { AchievementContext } from '../context/contexts'

export function useAchievement() {
  const context = useContext(AchievementContext)
  if (!context) {
    throw new Error('useAchievement must be used within an AchievementProvider')
  }
  return context
}
