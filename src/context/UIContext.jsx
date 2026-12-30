import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

const UIContext = createContext(null)

export const PROFILE_TABS = [
  { id: 'posts', label: 'Posts' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'photos', label: 'Photos' },
  { id: 'more', label: 'More' },
]

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function scrollElementIntoView(id) {
  if (typeof window === 'undefined') return
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const el = document.getElementById(id)
      if (!el) return
      el.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      })
    })
  })
}

function scrollWindowTop() {
  if (typeof window === 'undefined') return
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  })
}

export function UIProvider({ children }) {
  const [view, setView] = useState('profile')
  const [tab, setTabState] = useState('posts')
  const [projectId, setProjectId] = useState(null)
  const [skillFilter, setSkillFilter] = useState(null)
  const [messengerOpen, setMessengerOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)
  const toastIdRef = useRef(0)

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  const showToast = useCallback((message) => {
    if (!message) return
    toastIdRef.current += 1
    setToast({ id: toastIdRef.current, message })
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800)
  }, [])

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    setToast(null)
  }, [])

  const setTab = useCallback((nextTab) => {
    if (!PROFILE_TABS.some((item) => item.id === nextTab)) return
    setView('profile')
    setTabState(nextTab)
    if (nextTab !== 'projects') setSkillFilter(null)
  }, [])

  const goToTab = useCallback((nextTab, options = {}) => {
    if (!PROFILE_TABS.some((item) => item.id === nextTab)) return
    setView('profile')
    setTabState(nextTab)
    setSkillFilter(nextTab === 'projects' && options.skill ? options.skill : null)
    if (options.scroll !== false) scrollElementIntoView('profile-tabs')
  }, [])

  const filterBySkill = useCallback((skill) => {
    if (!skill) return
    setView('profile')
    setTabState('projects')
    setSkillFilter(skill)
    scrollElementIntoView('profile-tabs')
  }, [])

  const clearSkillFilter = useCallback(() => setSkillFilter(null), [])

  const goToActivity = useCallback(() => {
    setView('activity')
    scrollWindowTop()
  }, [])

  const goHome = useCallback(() => {
    setView('profile')
    setTabState('posts')
    setSkillFilter(null)
    scrollWindowTop()
  }, [])

  const openProject = useCallback((id) => {
    if (!id) return
    setProjectId(id)
  }, [])

  const closeProject = useCallback(() => setProjectId(null), [])

  const openMessenger = useCallback(() => setMessengerOpen(true), [])
  const closeMessenger = useCallback(() => setMessengerOpen(false), [])
  const toggleMessenger = useCallback(() => setMessengerOpen((open) => !open), [])

  const openTerminal = useCallback(() => setTerminalOpen(true), [])
  const closeTerminal = useCallback(() => setTerminalOpen(false), [])
  const toggleTerminal = useCallback(() => setTerminalOpen((open) => !open), [])

  const value = useMemo(
    () => ({
      view,
      tab,
      projectId,
      skillFilter,
      messengerOpen,
      terminalOpen,
      toast,
      setTab,
      goToTab,
      goToActivity,
      goHome,
      filterBySkill,
      clearSkillFilter,
      openProject,
      closeProject,
      openMessenger,
      closeMessenger,
      toggleMessenger,
      openTerminal,
      closeTerminal,
      toggleTerminal,
      showToast,
      dismissToast,
    }),
    [
      view,
      tab,
      projectId,
      skillFilter,
      messengerOpen,
      terminalOpen,
      toast,
      setTab,
      goToTab,
      goToActivity,
      goHome,
      filterBySkill,
      clearSkillFilter,
      openProject,
      closeProject,
      openMessenger,
      closeMessenger,
      toggleMessenger,
      openTerminal,
      closeTerminal,
      toggleTerminal,
      showToast,
      dismissToast,
    ],
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export function useUI() {
  const context = useContext(UIContext)
  if (!context) throw new Error('useUI must be used inside UIProvider')
  return context
}
