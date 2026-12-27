import { useTheme } from './useTheme'
import { useSound } from './useSound'
import { useAchievement } from './useAchievement'

export function useThemeControl() {
  const { theme, toggleTheme } = useTheme()
  const { playSound } = useSound()
  const { unlock } = useAchievement()

  const toggleThemeWithFeedback = () => {
    const next = theme === 'day' ? 'night' : 'day'
    toggleTheme()
    playSound('toggle')
    if (next === 'night') unlock('nightOwl')
  }

  return { theme, toggleTheme: toggleThemeWithFeedback }
}
