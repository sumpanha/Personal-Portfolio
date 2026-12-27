import { useEffect, useMemo, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { NAV_LINKS } from '../../constants/navLinks'
import { useAchievement } from '../../hooks/useAchievement'
import { useLanguage } from '../../hooks/useLanguage'
import { useSound } from '../../hooks/useSound'
import { scrollToTop } from '../../utils/smoothScroll'
import PixelCat from '../Pixel/PixelCat'
import {
  PixelBunny,
  PixelButterfly,
  PixelCampfire,
  PixelCloud,
  PixelFlower,
  PixelLantern,
  PixelSun,
  PixelTerrain,
} from '../Pixel/PixelScenery'
import { FLOWER_COLORS } from '../Pixel/pixelArtData'

function hash(value) {
  const x = Math.sin(value * 73.1 + 17.9) * 43758.5453
  return x - Math.floor(x)
}

function Footer() {
  const { t } = useLanguage()
  const { recordCatClick, recordFooterReach } = useAchievement()
  const { playSound } = useSound()
  const footerRef = useRef(null)
  const catTimerRef = useRef(null)
  const inView = useInView(footerRef, { once: true, amount: 0.2 })
  const [catAwake, setCatAwake] = useState(false)
  const year = new Date().getFullYear()

  const stars = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${Math.round(hash(index + 3) * 96)}%`,
        top: `${Math.round(4 + hash(index + 41) * 52)}%`,
        size: hash(index + 77) > 0.8 ? 4 : 3,
        duration: `${(2 + hash(index + 101) * 3).toFixed(1)}s`,
        delay: `-${(hash(index + 131) * 4).toFixed(1)}s`,
      })),
    [],
  )

  useEffect(() => {
    if (inView) recordFooterReach()
  }, [inView, recordFooterReach])

  useEffect(() => {
    return () => {
      if (catTimerRef.current) window.clearTimeout(catTimerRef.current)
    }
  }, [])

  const handleCatClick = () => {
    recordCatClick()
    playSound('meow')
    setCatAwake(true)
    if (catTimerRef.current) window.clearTimeout(catTimerRef.current)
    catTimerRef.current = window.setTimeout(() => setCatAwake(false), 1600)
  }

  const handleBackToTop = () => {
    playSound('click')
    scrollToTop()
  }

  return (
    <footer
      ref={footerRef}
      data-footer
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--footer-bg)] text-[var(--footer-text)] transition-colors duration-500"
    >
      {/* Interactive pixel environment */}
      <div className="relative h-[176px] overflow-hidden sm:h-[200px]">
        <div className="footer-scene-layer footer-scene-day" aria-hidden="true" />
        <div className="footer-scene-layer footer-scene-night" aria-hidden="true" />

        {/* Night sky stars */}
        <div className="night-only pointer-events-none absolute inset-0" aria-hidden="true">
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
        </div>

        {/* Day sky details */}
        <div
          className="day-only pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <span className="absolute right-[10%] top-5 opacity-90">
            <PixelSun width={36} />
          </span>
          <span className="absolute left-[7%] top-7 opacity-80">
            <PixelCloud width={72} />
          </span>
          <span className="absolute right-[32%] top-4 opacity-60">
            <PixelCloud width={52} />
          </span>
        </div>

        {/* Occasional butterflies */}
        <PixelButterfly color="#f0a23c" left="20%" top="38%" duration={17} delay={0} width={22} />
        <PixelButterfly color="#63aef0" left="46%" top="20%" duration={21} delay={-6} width={18} />
        <PixelButterfly color="#ef8fb0" left="68%" top="42%" duration={19} delay={-11} width={20} />

        {/* Grass and dirt blocks */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[74px]"
          aria-hidden="true"
        >
          <PixelTerrain
            blocks={40}
            minHeight={28}
            variance={34}
            animated
            className="h-full"
          />
        </div>

        {/* Growing flowers */}
        <PixelFlower
          color={FLOWER_COLORS[0]}
          width={18}
          delay={0.15}
          className="absolute bottom-[44px] left-[34%] z-10"
        />
        <PixelFlower
          color={FLOWER_COLORS[1]}
          width={16}
          delay={0.24}
          className="absolute bottom-[36px] left-[44%] z-10"
        />
        <PixelFlower
          color={FLOWER_COLORS[2]}
          width={16}
          delay={0.3}
          className="absolute bottom-[40px] left-[58%] z-10"
        />
        <PixelFlower
          color={FLOWER_COLORS[3]}
          width={18}
          delay={0.36}
          className="absolute bottom-[34px] left-[72%] z-10"
        />
        <PixelFlower
          color={FLOWER_COLORS[4]}
          width={15}
          delay={0.42}
          className="absolute bottom-[42px] left-[86%] z-10 hidden sm:inline-block"
        />
        <PixelFlower
          color={FLOWER_COLORS[1]}
          width={14}
          delay={0.48}
          className="absolute bottom-[30px] left-[5%] z-10 hidden sm:inline-block"
        />

        {/* Night lanterns and campfire */}
        <div
          className="night-only pointer-events-none absolute inset-0 z-10"
          aria-hidden="true"
        >
          <span className="absolute bottom-[56px] left-[3%]">
            <PixelLantern width={24} />
          </span>
          <span className="absolute bottom-[52px] right-[4%]">
            <PixelLantern width={22} />
          </span>
          <span className="absolute bottom-[54px] right-[20%]">
            <PixelCampfire />
          </span>
        </div>

        {/* Sleeping pixel bunny (night) */}
        <div
          className="night-only pointer-events-none absolute bottom-[44px] left-[24%] z-10"
          aria-hidden="true"
        >
          <PixelBunny width={42} />
        </div>

        {/* Sleeping pixel cat — click to wake */}
        <div className="absolute bottom-[44px] left-[11%] z-20 sm:left-[14%]">
          <button
            type="button"
            onClick={handleCatClick}
            aria-label={
              catAwake
                ? t('companion.pet')
                : `${t('companion.pet')} — ${t('companion.sleeping')}`
            }
            title={t('companion.pet')}
            className="pixel-cat-btn relative block"
          >
            <PixelCat
              state={catAwake ? 'excited' : 'sleep'}
              size={58}
              showZzz={!catAwake}
            />
          </button>
        </div>
      </div>

      {/* Footer content */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-7 sm:flex-row">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <a
              href="#home"
              className="font-display text-base font-bold tracking-tight text-[var(--footer-text)]"
            >
              Sum Panha<span className="text-[var(--gold)]">.</span>
            </a>
            <p className="font-mono text-[11px] text-[var(--footer-muted)]">
              © {year} {t('footer.rights')}
            </p>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium text-[var(--footer-muted)] transition-colors hover:text-[var(--gold)]"
                >
                  {t(`nav.${link.key}`)}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--footer-text)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUp size={12} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
