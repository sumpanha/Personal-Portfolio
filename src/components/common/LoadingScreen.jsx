import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const TILES = [
  { id: 'blue', x: 2, y: 2, fill: '#0866ff', delay: 0.04, from: { x: -10, y: -10 } },
  { id: 'gold', x: 12.5, y: 2, fill: '#ffd166', delay: 0.12, from: { x: 10, y: -10 } },
  { id: 'green', x: 2, y: 12.5, fill: '#31a24c', delay: 0.2, from: { x: -10, y: 10 } },
  { id: 'red', x: 12.5, y: 12.5, fill: '#f0284a', delay: 0.28, from: { x: 10, y: 10 } },
]

const BOOT_STEPS = [
  { at: 0, text: 'booting voxel.phnom-penh ...' },
  { at: 32, text: 'loading spring-boot · react · projects ...' },
  { at: 68, text: 'linking github & telegram bridge ...' },
  { at: 96, text: 'ready — welcome to panha.dev' },
]

function getBootMessage(progress) {
  let message = BOOT_STEPS[0].text
  for (const step of BOOT_STEPS) {
    if (progress >= step.at) message = step.text
  }
  return message
}

export default function LoadingScreen() {
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  // Lock page scroll while preloader is visible
  useEffect(() => {
    if (!visible) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [visible])

  // Allow instant skip with Escape or Space
  useEffect(() => {
    if (!visible) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape' || event.key === ' ') {
        setProgress(100)
        setVisible(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [visible])

  // Smooth eased 0 -> 100% progress animation synchronized with document readiness
  useEffect(() => {
    if (!visible) return undefined

    if (reducedMotion) {
      setProgress(100)
      const quickTimer = window.setTimeout(() => setVisible(false), 260)
      return () => window.clearTimeout(quickTimer)
    }

    const totalDuration = 1480
    const startTime = performance.now()
    let rafId = null
    let closeTimer = null
    let cancelled = false

    const tick = (now) => {
      if (cancelled) return
      const elapsed = now - startTime
      const linear = Math.min(1, elapsed / totalDuration)
      // Cubic ease-out with slight pause feel near 88% before crisp snap to 100%
      const eased = 1 - Math.pow(1 - linear, 3)
      const pct = Math.min(100, Math.round(eased * 100))
      setProgress(pct)

      if (linear < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        closeTimer = window.setTimeout(() => {
          if (!cancelled) setVisible(false)
        }, 220)
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      cancelled = true
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      if (closeTimer !== null) window.clearTimeout(closeTimer)
    }
  }, [visible, reducedMotion])

  const formattedPct = String(progress).padStart(2, '0')

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="portfolio-preloader"
          className="preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading panha.dev portfolio"
          onClick={() => setVisible(false)}
          initial={{ opacity: 1 }}
          exit={
            reducedMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  y: '-100%',
                  opacity: 0.96,
                  transition: { duration: 0.62, ease: [0.76, 0, 0.24, 1] },
                }
          }
        >
          {/* Subtle engineering pixel-dot grid & dual cobalt/gold ambient glow */}
          <div className="preloader-grid" aria-hidden="true" />
          <div className="preloader-glow" aria-hidden="true" />

          {/* Corner telemetry labels */}
          <div className="preloader-corner preloader-corner-tl" aria-hidden="true">
            <span className="preloader-dot" />
            <span>PANHA.DEV // SYS_BOOT</span>
          </div>
          <div className="preloader-corner preloader-corner-tr" aria-hidden="true">
            <span>PHNOM PENH · KH</span>
          </div>

          {/* Center Voxel Brand Mark + Wordmark + Boot Progress */}
          <motion.div
            className="preloader-center"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -24, scale: 0.96, transition: { duration: 0.3 } }
            }
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Animated 4-Tile Voxel Logo Mark */}
            <div className="preloader-logo-stage">
              <div className="preloader-logo-ring" aria-hidden="true" />
              <div className="preloader-logo-box">
                <svg
                  viewBox="0 0 24 24"
                  width="54"
                  height="54"
                  aria-hidden="true"
                  focusable="false"
                >
                  {TILES.map((tile) => (
                    <motion.rect
                      key={tile.id}
                      x={tile.x}
                      y={tile.y}
                      width="9.5"
                      height="9.5"
                      rx="2.3"
                      fill={tile.fill}
                      initial={
                        reducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 0.4, x: tile.from.x, y: tile.from.y }
                      }
                      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 20,
                        delay: tile.delay,
                      }}
                    />
                  ))}
                  <motion.rect
                    x="5"
                    y="5"
                    width="3.5"
                    height="3.5"
                    rx="0.7"
                    fill="#ffffff"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.92, 0.72, 0.92] }}
                    transition={{ delay: 0.35, duration: 1.4, repeat: Infinity }}
                  />
                </svg>
              </div>
            </div>

            {/* Brand Wordmark */}
            <motion.div
              className="preloader-brand"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="preloader-brand-main">panha</span>
              <span className="preloader-brand-accent">.dev</span>
            </motion.div>

            <motion.p
              className="preloader-role"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28, duration: 0.35 }}
            >
              Sum Panha · Backend &amp; Full-Stack Developer
            </motion.p>

            {/* Precision Progress Bar + Monospace Boot Line */}
            <div className="preloader-progress-wrap">
              <div className="preloader-progress-meta">
                <span className="preloader-boot-msg">{getBootMessage(progress)}</span>
                <span className="preloader-pct">{formattedPct}%</span>
              </div>

              <div className="preloader-track" aria-hidden="true">
                <div
                  className="preloader-bar"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>
            </div>
          </motion.div>

          {/* Bottom Coordinate Strip */}
          <div className="preloader-foot" aria-hidden="true">
            <span>11.5564° N, 104.9282° E</span>
            <span className="preloader-foot-sep">·</span>
            <span>Java · Spring Boot · React</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
