import { useEffect, useState } from 'react'
import { ThemeContext } from './contexts'

const THEME_STORAGE_KEY = 'portfolio_theme_v1'

function getInitialTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (stored === 'night' || stored === 'day') return stored
  } catch {
    // ignore storage errors
  }
  return document.documentElement.dataset.theme === 'night' ? 'night' : 'day'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // ignore storage errors in private browsing
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === 'day' ? 'night' : 'day'))
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
