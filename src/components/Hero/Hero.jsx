import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { useThemeControl } from '../../hooks/useThemeControl'
import PixelName from '../Pixel/PixelName'
import PixelSteve from '../Pixel/PixelSteve'
import {
  PixelCloud,
  PixelFlower,
  PixelMoon,
  PixelSun,
  PixelTerrain,
} from '../Pixel/PixelScenery'
import { FLOWER_COLORS } from '../Pixel/pixelArtData'

const STAR_COUNT = 30

function hash(value) {
  const x = Math.sin(value * 91.7 + 21.3) * 43758.5453
  return x - Math.floor(x)
}

function Hero() {
  const { t } = useLanguage()
  const { theme, toggleTheme } = useThemeControl()
  const reducedMotion = useReducedMotion()
  const isNight = theme === 'night'
  const name = t('about.name')
  const [replayKey, setReplayKey] = useState(0)
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const starsY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const cloudsY = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 0.85, 0.15])
  const terrainY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  // Rebuild the block name every 7 seconds (clicking the name also replays it).
  useEffect(() => {
    if (reducedMotion) return undefined
    const timer = window.setTimeout(() => {
      setReplayKey((key) => key + 1)
    }, 7000)
    return () => window.clearTimeout(timer)
  }, [replayKey, reducedMotion])

  const stars = useMemo(
    () =>
      Array.from({ length: STAR_COUNT }, (_, index) => ({
        id: index,
        left: `${Math.round(hash(index + 1) * 96)}%`,
        top: `${Math.round(hash(index + 31) * 62)}%`,
        size: hash(index + 61) > 0.78 ? 4 : 3,
        duration: `${(2 + hash(index + 91) * 3).toFixed(1)}s`,
        delay: `-${(hash(index + 121) * 4).toFixed(1)}s`,
      })),
    [],
  )

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden pb-36 pt-28 sm:pb-40 sm:pt-32"
    >
      {/* Cross-fading day / night skies */}
      <div className="hero-sky-layer hero-sky-day" aria-hidden="true" />
      <div className="hero-sky-layer hero-sky-night" aria-hidden="true" />

      {/* Twinkling pixel stars (night) */}
      <motion.div
        className="hero-stars pointer-events-none absolute inset-0 z-[1]"
        style={reducedMotion ? undefined : { y: starsY }}
        aria-hidden="true"
      >
        {stars.map((star) => (
          <span
            key={star.id}
            className="pixel-star"
            style={{
              left: star.left,
              top: star.top,
              '--s': `${star.size}px`,
              '--dur': star.duration,
              '--d': star.delay,
            }}
          />
        ))}
      </motion.div>

      {/* Drifting pixel clouds */}
      <motion.div
        className="hero-clouds pointer-events-none absolute inset-0 z-[1] overflow-hidden"
        style={reducedMotion ? undefined : { y: cloudsY }}
        aria-hidden="true"
      >
        <span className="pixel-cloud" style={{ top: '15%', left: 0, '--dur': '52s', '--d': '-12s' }}>
          <PixelCloud width={120} />
        </span>
        <span className="pixel-cloud" style={{ top: '35%', left: 0, '--dur': '68s', '--d': '-40s' }}>
          <PixelCloud width={82} />
        </span>
        <span className="pixel-cloud" style={{ top: '8%', left: 0, '--dur': '76s', '--d': '-58s' }}>
          <PixelCloud width={146} />
        </span>
      </motion.div>

      {/* Interactive pixel sun / moon toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isNight ? t('theme.switchToDay') : t('theme.switchToNight')}
        title={isNight ? t('theme.switchToDay') : t('theme.switchToNight')}
        className="pixel-celestial-btn absolute left-5 top-24 z-20 hidden h-16 w-16 sm:left-10 sm:top-28 sm:inline-flex sm:h-[72px] sm:w-[72px]"
      >
        <span
          className={`absolute transition-all duration-500 ${
            isNight ? 'scale-50 -rotate-45 opacity-0' : 'scale-100 rotate-0 opacity-100'
          }`}
          aria-hidden="true"
        >
          <PixelSun width={46} />
        </span>
        <span
          className={`absolute transition-all duration-500 ${
            isNight ? 'scale-100 rotate-0 opacity-100' : 'scale-50 rotate-45 opacity-0'
          }`}
          aria-hidden="true"
        >
          <PixelMoon width={40} />
        </span>
      </button>

      {/* Centered hero content */}
      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center"
        style={reducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="hero-badge"
        >
          <span
            className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]"
            aria-hidden="true"
          />
          <span>{t('hero.badge')}</span>
        </motion.div>

        <div className="mt-7 inline-flex flex-col items-center">
          <h1 aria-label={name}>
            <span className="sr-only">{name}</span>
            <button
              type="button"
              onClick={() => setReplayKey((key) => key + 1)}
              aria-label={t('hero.replayName')}
              title={t('hero.replayName')}
              className="block cursor-pointer border-0 bg-transparent p-0"
            >
              <span className="pointer-events-none block" aria-hidden="true">
                <PixelName key={replayKey} text={name} />
              </span>
            </button>
          </h1>

          {/* Steve places the letter blocks from left to right */}
          <div
            className="relative mt-1 h-12 w-full"
            role="img"
            aria-label={t('hero.steveBuilder')}
          >
            <div key={replayKey} className="steve-runner">
              <PixelSteve size={48} />
            </div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--hero-text-muted)] sm:text-xs"
        >
          {t('hero.kicker')}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 max-w-2xl font-display text-lg font-semibold leading-snug text-[var(--hero-text)] sm:text-2xl"
        >
          {t('hero.titleLine1')}{' '}
          <span className="text-[var(--accent-strong)]">{t('hero.titleAccent')}</span>{' '}
          {t('hero.titleLine2')}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 max-w-xl text-sm text-[var(--hero-text-muted)] sm:text-base"
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.76, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#portfolio" className="btn-pixel px-5 py-2.5 text-sm">
            <span>{t('hero.ctaProjects')}</span>
            <ArrowDownRight size={15} aria-hidden="true" />
          </a>
          <a href="#contact" className="btn-pixel-secondary px-5 py-2.5 text-sm">
            <span>{t('hero.ctaContact')}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-10 inline-flex flex-col items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--hero-text-muted)] transition-colors hover:text-[var(--hero-text)]"
        >
          <span>{t('hero.scrollHint')}</span>
          {reducedMotion ? (
            <ChevronDown size={16} aria-hidden="true" />
          ) : (
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              <ChevronDown size={16} />
            </motion.span>
          )}
        </motion.a>
      </motion.div>

      {/* Pixel terrain with tiny growing flowers */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-16 sm:h-20"
        style={reducedMotion ? undefined : { y: terrainY }}
        aria-hidden="true"
      >
        <PixelTerrain
          blocks={36}
          minHeight={24}
          variance={22}
          animated
          className="h-full"
        />
        <PixelFlower
          color={FLOWER_COLORS[0]}
          width={16}
          delay={0.2}
          className="absolute bottom-[30%] left-[10%]"
        />
        <PixelFlower
          color={FLOWER_COLORS[1]}
          width={14}
          delay={0.32}
          className="absolute bottom-[20%] left-[26%] hidden sm:inline-block"
        />
        <PixelFlower
          color={FLOWER_COLORS[3]}
          width={16}
          delay={0.38}
          className="absolute bottom-[26%] right-[22%]"
        />
        <PixelFlower
          color={FLOWER_COLORS[2]}
          width={14}
          delay={0.46}
          className="absolute bottom-[18%] right-[8%] hidden sm:inline-block"
        />
      </motion.div>
    </section>
  )
}

export default Hero
