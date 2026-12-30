import { useContext } from 'react'
import { ThemeContext } from '../context/contexts'

export function useThemeMode() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useThemeMode must be used inside ThemeProvider')
  }
  return context
}
