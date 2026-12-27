import { useCallback, useEffect, useRef, useState } from 'react'
import { AchievementContext } from './contexts'
import { useSound } from '../hooks/useSound'
import { PROJECTS } from '../data/projects'

const ACHIEVEMENT_STORAGE_KEY = 'portfolio_achievements_v1'
const CAT_CLICKS_STORAGE_KEY = 'portfolio_cat_clicks_v1'
const EXPLORED_PROJECTS_STORAGE_KEY = 'portfolio_explored_projects_v1'

function loadUnlocked() {
  try {
    const raw = window.localStorage.getItem(ACHIEVEMENT_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : []
  } catch {
    return []
  }
}

export function AchievementProvider({ children }) {
  const { playSound } = useSound()
  const [unlockedIds, setUnlockedIds] = useState(loadUnlocked)
  const [toasts, setToasts] = useState([])
  const unlockedRef = useRef(new Set(unlockedIds))

  useEffect(() => {
    unlockedRef.current = new Set(unlockedIds)
  }, [unlockedIds])

  const unlock = useCallback(
    (id) => {
      if (!id || unlockedRef.current.has(id)) return
      unlockedRef.current.add(id)
      const next = Array.from(unlockedRef.current)
      setUnlockedIds(next)
      try {
        window.localStorage.setItem(ACHIEVEMENT_STORAGE_KEY, JSON.stringify(next))
      } catch {
        // ignore storage errors
      }
      const toastId = `${id}-${Date.now()}`
      setToasts((prev) => [...prev, { id: toastId, achievementId: id }].slice(-3))
      playSound('achievement')
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((toast) => toast.id !== toastId))
      }, 4600)
    },
    [playSound],
  )

  const recordCatClick = useCallback(() => {
    let count = 0
    try {
      count = Number(window.localStorage.getItem(CAT_CLICKS_STORAGE_KEY)) || 0
    } catch {
      count = 0
    }
    count += 1
    try {
      window.localStorage.setItem(CAT_CLICKS_STORAGE_KEY, String(count))
    } catch {
      // ignore
    }
    if (count >= 5) unlock('catWhisperer')
    return count
  }, [unlock])

  const recordProjectOpen = useCallback(
    (projectId) => {
      if (!projectId) return
      let explored = []
      try {
        const raw = window.localStorage.getItem(EXPLORED_PROJECTS_STORAGE_KEY)
        const parsed = raw ? JSON.parse(raw) : []
        explored = Array.isArray(parsed) ? parsed : []
      } catch {
        explored = []
      }
      if (!explored.includes(projectId)) {
        explored = [...explored, projectId]
        try {
          window.localStorage.setItem(
            EXPLORED_PROJECTS_STORAGE_KEY,
            JSON.stringify(explored),
          )
        } catch {
          // ignore
        }
      }
      const uniqueExplored = new Set(explored)
      const allExplored = PROJECTS.every((project) => uniqueExplored.has(project.id))
      if (allExplored) unlock('projectExplorer')
    },
    [unlock],
  )

  const recordFooterReach = useCallback(() => {
    unlock('journeyComplete')
  }, [unlock])

  // First visit achievement arrives quietly after the hero animation settles.
  useEffect(() => {
    const timer = window.setTimeout(() => unlock('firstVisit'), 1250)
    return () => window.clearTimeout(timer)
  }, [unlock])

  return (
    <AchievementContext.Provider
      value={{
        unlockedIds,
        unlock,
        recordCatClick,
        recordProjectOpen,
        recordFooterReach,
        toasts,
      }}
    >
      {children}
    </AchievementContext.Provider>
  )
}
