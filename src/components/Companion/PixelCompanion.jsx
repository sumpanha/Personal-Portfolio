import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import PixelCat from '../Pixel/PixelCat'
import { useAchievement } from '../../hooks/useAchievement'
import { useLanguage } from '../../hooks/useLanguage'
import { useSound } from '../../hooks/useSound'
import { useTheme } from '../../hooks/useTheme'

const SPOTS = [
  { y: 0, facing: 1 },
  { y: -118, facing: 1 },
  { y: -222, facing: 1 },
  { y: -64, facing: 1 },
]

function PixelCompanion() {
  const { theme } = useTheme()
  const { recordCatClick } = useAchievement()
  const { playSound } = useSound()
  const { t } = useLanguage()
  const reducedMotion = useReducedMotion()

  const [catState, setCatState] = useState('idle')
  const [spotIndex, setSpotIndex] = useState(0)
  const [facing, setFacing] = useState(1)
  const [pastHero, setPastHero] = useState(false)

  const spotRef = useRef(0)
  const timerRef = useRef(null)
  const petTimerRef = useRef(null)
  const petCountRef = useRef(0)
  const nightRef = useRef(theme === 'night')
  nightRef.current = theme === 'night'

  const clearTimers = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    if (petTimerRef.current) window.clearTimeout(petTimerRef.current)
    timerRef.current = null
    petTimerRef.current = null
  }, [])

  const queueNext = useCallback(
    (delay) => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => {
        if (nightRef.current) {
          setCatState((current) => (current === 'sleep' ? current : 'sleep'))
          queueNext(4200 + Math.random() * 2600)
          return
        }

        const roll = Math.random()
        if (roll < 0.34) {
          // Wander to a different decorative gutter spot
          const current = spotRef.current
          let next = current
          while (next === current) {
            next = Math.floor(Math.random() * SPOTS.length)
          }
          spotRef.current = next
          setFacing(SPOTS[next].y < SPOTS[current].y ? 1 : -1)
          setSpotIndex(next)
          setCatState('walk')
          queueNext(2250)
          return
        }

        if (roll < 0.56) {
          setCatState('blink')
          queueNext(900)
          return
        }

        if (roll < 0.76) {
          setCatState('sit')
          queueNext(2600 + Math.random() * 1600)
          return
        }

        setCatState('idle')
        queueNext(2400 + Math.random() * 1800)
      }, delay)
    },
    [],
  )

  // Keep the hero free of characters: the companion only enters after the hero.
  useEffect(() => {
    const updateVisibility = () => {
      const hero = document.getElementById('home')
      const limit = hero ? hero.offsetHeight - 140 : window.innerHeight
      setPastHero(window.scrollY > limit)
    }
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('resize', updateVisibility, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
    }
  }, [])

  useEffect(() => {
    clearTimers()

    if (!pastHero) {
      setCatState(theme === 'night' ? 'sleep' : 'sit')
      return undefined
    }

    if (reducedMotion) {
      setCatState(theme === 'night' ? 'sleep' : 'sit')
      return undefined
    }

    if (theme === 'night') {
      setCatState('sleep')
      queueNext(5200)
    } else {
      setCatState('idle')
      queueNext(2800)
    }

    return clearTimers
  }, [pastHero, theme, reducedMotion, clearTimers, queueNext])

  const handlePet = () => {
    recordCatClick()
    playSound('meow')
    petCountRef.current += 1
    const reaction = petCountRef.current % 2 === 1 ? 'excited' : 'jump'
    setCatState(reaction)

    if (timerRef.current) window.clearTimeout(timerRef.current)
    if (petTimerRef.current) window.clearTimeout(petTimerRef.current)

    petTimerRef.current = window.setTimeout(() => {
      if (reducedMotion) {
        setCatState(theme === 'night' ? 'sleep' : 'sit')
        return
      }
      setCatState(theme === 'night' ? 'sleep' : 'idle')
      queueNext(2600)
    }, 1400)
  }

  const spot = SPOTS[spotIndex] || SPOTS[0]
  const isSleeping = catState === 'sleep'
  const label = isSleeping
    ? `${t('companion.pet')} — ${t('companion.sleeping')}`
    : t('companion.pet')

  if (!pastHero) {
    return null
  }

  return (
    <motion.div
      className="pointer-events-none fixed left-1 z-30 hidden xl:block"
      style={{ bottom: 92 }}
      animate={{ y: reducedMotion ? 0 : spot.y }}
      transition={{ duration: 2.2, ease: 'easeInOut' }}
    >
      <div className="group pointer-events-auto relative">
        <button
          type="button"
          onClick={handlePet}
          aria-label={label}
          className="pixel-cat-btn relative block"
        >
          <span
            className="inline-flex items-end"
            style={{
              transform: `scaleX(${reducedMotion ? 1 : facing})`,
              transition: 'transform 0.2s ease',
            }}
          >
            <PixelCat
              state={catState}
              size={42}
              showZzz={isSleeping}
            />
          </span>
        </button>

        <span className="companion-tip">
          <span className="pixel-tooltip pixel-tooltip--left">
            <span className="pixel-tooltip-title">{t('companion.pet')}</span>
            <span className="pixel-tooltip-meta">
              {isSleeping ? t('companion.sleeping') : t('companion.hint')}
            </span>
          </span>
        </span>
      </div>
    </motion.div>
  )
}

export default PixelCompanion
