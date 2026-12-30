import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useThemeMode } from '../../hooks/useThemeMode'
import { COVER_MEDIA } from '../../data/coverMedia'
import CoverScene from './CoverScene'
import CoverVideo from './CoverVideo'
import {
  CatButton,
  CoverForeground,
  CoverPropsLayer,
  LanternButton,
  LaptopButton,
  MoonHit,
} from './CoverOverlays'

let meteorSeq = 0

function buildMeteor({ wish = false } = {}) {
  const startX = wish ? 1280 + Math.random() * 90 : 1040 + Math.random() * 380
  const startY = wish ? 44 + Math.random() * 40 : 10 + Math.random() * 86
  const dx = -(170 + Math.random() * 120)
  const dy = 58 + Math.random() * 70
  const rotate = (Math.atan2(dy, dx) * 180) / Math.PI
  return {
    id: (meteorSeq += 1),
    wish,
    style: {
      left: `${(startX / 1720) * 100}%`,
      top: `${(startY / 400) * 100}%`,
      '--m-rot': `${rotate.toFixed(1)}deg`,
      '--m-dx': `${((dx / 1720) * 100).toFixed(2)}cqw`,
      '--m-dy': `${((dy / 1720) * 100).toFixed(2)}cqw`,
      animationDuration: `${(wish ? 0.95 : 1.05 + Math.random() * 0.35).toFixed(2)}s`,
    },
  }
}

const DEFAULT_LANTERNS = [1, 1]

export default function Cover({ onOpenTerminal }) {
  const { resolvedTheme, isNight } = useThemeMode()
  const prefersReduced = useReducedMotion()
  const frameRef = useRef(null)
  const rafRef = useRef(0)
  const timersRef = useRef(new Set())
  const [inView, setInView] = useState(true)
  const [catHappy, setCatHappy] = useState(false)
  const [lanterns, setLanterns] = useState(DEFAULT_LANTERNS)
  const [meteors, setMeteors] = useState([])
  const [moonPulse, setMoonPulse] = useState(false)
  const [laptopPulse, setLaptopPulse] = useState(false)

  const reducedMotion = Boolean(prefersReduced)
  const useVideo = COVER_MEDIA.enabled

  const later = useCallback((fn, ms) => {
    const id = window.setTimeout(() => {
      timersRef.current.delete(id)
      fn()
    }, ms)
    timersRef.current.add(id)
    return id
  }, [])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      timers.clear()
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  /* Pause animations when the cover scrolls out of view */
  useEffect(() => {
    const node = frameRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        setInView(entry.isIntersecting)
      },
      { threshold: 0.02 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  /* Mouse parallax (fine pointers only) */
  const handlePointerMove = useCallback(
    (event) => {
      if (reducedMotion || event.pointerType !== 'mouse') return
      const node = frameRef.current
      if (!node) return
      const rect = node.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1
      const clampedX = Math.max(-1, Math.min(1, x)).toFixed(3)
      const clampedY = Math.max(-1, Math.min(1, y)).toFixed(3)
      if (rafRef.current) return
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0
        const current = frameRef.current
        if (!current) return
        current.style.setProperty('--mx', clampedX)
        current.style.setProperty('--my', clampedY)
      })
    },
    [reducedMotion],
  )

  const handlePointerLeave = useCallback(() => {
    const node = frameRef.current
    if (!node) return
    node.style.setProperty('--mx', '0')
    node.style.setProperty('--my', '0')
  }, [])

  /* Meteors */
  const spawnMeteor = useCallback(
    (wish = false) => {
      if (reducedMotion) return
      const meteor = buildMeteor({ wish })
      setMeteors((current) => [...current.slice(-4), meteor])
      later(() => {
        setMeteors((current) => current.filter((item) => item.id !== meteor.id))
      }, wish ? 1300 : 1500)
    },
    [later, reducedMotion],
  )

  useEffect(() => {
    if (!isNight || reducedMotion || !inView) return undefined
    let timeoutId
    const schedule = (delay) => {
      timeoutId = window.setTimeout(() => {
        spawnMeteor(false)
        schedule(7000 + Math.random() * 7000)
      }, delay)
    }
    schedule(5000 + Math.random() * 4000)
    return () => window.clearTimeout(timeoutId)
  }, [isNight, inView, reducedMotion, spawnMeteor])

  const handleMoon = useCallback(() => {
    setMoonPulse(true)
    later(() => setMoonPulse(false), 1000)
    spawnMeteor(true)
  }, [later, spawnMeteor])

  const handleCat = useCallback(() => {
    setCatHappy(true)
    later(() => setCatHappy(false), 1500)
  }, [later])

  const handleLantern = useCallback((index) => {
    setLanterns((current) =>
      current.map((level, i) => (i === index ? (level + 1) % 3 : level)),
    )
  }, [])

  const handleLaptop = useCallback(() => {
    setLaptopPulse(true)
    later(() => setLaptopPulse(false), 650)
    if (typeof onOpenTerminal === 'function') onOpenTerminal()
  }, [later, onOpenTerminal])

  const paused = !inView

  return (
    <div
      ref={frameRef}
      className={[
        'cover-frame',
        `cover-${resolvedTheme}`,
        paused ? 'cover-paused' : '',
        moonPulse ? 'moon-wish' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive voxel artwork of Phnom Penh at sunset and night"
      role="img"
    >
      <div className="cover-stage">
        {useVideo ? (
          <CoverVideo theme={resolvedTheme} paused={paused} reducedMotion={reducedMotion} />
        ) : (
          <div className="cover-scene-layer">
            <CoverScene />
          </div>
        )}

        {!useVideo && (
          <>
            <MoonHit onClick={handleMoon} />

            <div className="cover-mid">
              <CoverPropsLayer />
              <LanternButton
                id="left"
                x={996}
                y={272}
                level={lanterns[0]}
                onCycle={() => handleLantern(0)}
                tip="Click the lantern to change its glow"
              />
              <LanternButton
                id="right"
                x={1392}
                y={272}
                level={lanterns[1]}
                onCycle={() => handleLantern(1)}
                mirrored
                tip="Click the lantern to change its glow"
              />
              <LaptopButton onClick={handleLaptop} active={laptopPulse} />
              <CatButton onClick={handleCat} happy={catHappy} isNight={isNight} />
            </div>

            <CoverForeground />
          </>
        )}

        <div className="cover-meteors" aria-hidden="true">
          {meteors.map((meteor) => (
            <span
              key={meteor.id}
              className={`meteor ${meteor.wish ? 'meteor-wish' : ''}`}
              style={meteor.style}
              onAnimationEnd={() =>
                setMeteors((current) => current.filter((item) => item.id !== meteor.id))
              }
            />
          ))}
        </div>

      </div>
    </div>
  )
}
