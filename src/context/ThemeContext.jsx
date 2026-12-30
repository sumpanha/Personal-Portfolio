import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { ThemeContext } from './contexts'

export const THEME_STORAGE_KEY = 'panha-theme-v1'
export const CAMBODIA_TIMEZONE = 'Asia/Phnom_Penh'
export const THEME_MODES = ['light', 'dark', 'auto']
const SHIFT_DURATION = 2100

export function getCambodiaHour(date = new Date()) {
  try {
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: CAMBODIA_TIMEZONE,
      hour: '2-digit',
      hour12: false,
    }).format(date)
    return Number(formatted) % 24
  } catch {
    return date.getHours()
  }
}

export function resolveAutoTheme(date = new Date()) {
  const hour = getCambodiaHour(date)
  return hour >= 6 && hour < 18 ? 'light' : 'dark'
}

function resolveTheme(mode, date = new Date()) {
  if (mode === 'auto') return resolveAutoTheme(date)
  return mode === 'dark' ? 'dark' : 'light'
}

function getInitialPreference() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (THEME_MODES.includes(stored)) return stored
  } catch {
    // ignore storage errors
  }
  const fromDom = document.documentElement.dataset.themePreference
  return THEME_MODES.includes(fromDom) ? fromDom : 'auto'
}

export function ThemeProvider({ children }) {
  const [mode, setModeState] = useState(getInitialPreference)
  const [resolved, setResolved] = useState(() => {
    const domTheme = document.documentElement.dataset.theme
    if (domTheme === 'light' || domTheme === 'dark') return domTheme
    return resolveTheme(getInitialPreference())
  })
  const [shift, setShift] = useState(null)
  const resolvedRef = useRef(resolved)
  const modeRef = useRef(mode)
  const shiftTimerRef = useRef(null)
  const shiftIdRef = useRef(0)

  useEffect(() => {
    resolvedRef.current = resolved
  }, [resolved])
  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  const applyResolved = useCallback((nextResolved) => {
    if (resolvedRef.current === nextResolved) return
    const direction = nextResolved === 'dark' ? 'to-night' : 'to-light'
    shiftIdRef.current += 1
    setShift({ id: shiftIdRef.current, direction })
    setResolved(nextResolved)
    resolvedRef.current = nextResolved
    document.documentElement.classList.add('theme-shifting')
    if (shiftTimerRef.current) window.clearTimeout(shiftTimerRef.current)
    shiftTimerRef.current = window.setTimeout(() => {
      document.documentElement.classList.remove('theme-shifting')
      setShift(null)
      shiftTimerRef.current = null
    }, SHIFT_DURATION)
  }, [])

  const setMode = useCallback(
    (nextMode) => {
      if (!THEME_MODES.includes(nextMode)) return
      setModeState(nextMode)
      modeRef.current = nextMode
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextMode)
      } catch {
        // ignore storage errors
      }
      applyResolved(resolveTheme(nextMode))
    },
    [applyResolved],
  )

  const toggleTheme = useCallback(() => {
    setMode(resolvedRef.current === 'dark' ? 'light' : 'dark')
  }, [setMode])

  // Keep DOM attributes in sync
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = resolved
    root.dataset.themePreference = mode
    root.style.colorScheme = resolved
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#18191A' : '#0866FF')
  }, [mode, resolved])

  // Follow Cambodia local time while preference is "auto"
  useEffect(() => {
    if (mode !== 'auto') return undefined
    const sync = () => {
      applyResolved(resolveAutoTheme())
    }
    const interval = window.setInterval(sync, 30000)
    const onVisibility = () => {
      if (document.visibilityState === 'visible') sync()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [mode, applyResolved])

  useEffect(() => {
    return () => {
      if (shiftTimerRef.current) window.clearTimeout(shiftTimerRef.current)
      document.documentElement.classList.remove('theme-shifting')
    }
  }, [])

  const value = useMemo(
    () => ({
      mode,
      theme: resolved,
      resolvedTheme: resolved,
      isNight: resolved === 'dark',
      shift,
      isTransitioning: Boolean(shift),
      setMode,
      setPreference: setMode,
      toggleTheme,
    }),
    [mode, resolved, shift, setMode, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
