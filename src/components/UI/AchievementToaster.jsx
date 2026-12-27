import { AnimatePresence, motion } from 'framer-motion'
import { useAchievement } from '../../hooks/useAchievement'
import { useLanguage } from '../../hooks/useLanguage'
import PixelArt from '../Pixel/PixelArt'
import { ART_PALETTES, PATTERNS } from '../Pixel/pixelArtData'

function AchievementToaster() {
  const { toasts } = useAchievement()
  const { t } = useLanguage()

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed right-4 top-20 z-[90] flex flex-col items-end gap-2 sm:right-6 sm:top-24"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            role="status"
            initial={{ opacity: 0, x: 28, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 22, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="achievement-toast"
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border-2 border-[#d3caae] bg-[#23262e]">
              <PixelArt
                pattern={PATTERNS.star}
                palette={ART_PALETTES.star}
                width={22}
              />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#f0bf58]">
                {t('achievements.unlocked')}
              </span>
              <span className="mt-0.5 block font-display text-sm font-semibold text-[#fffdf5]">
                {t(`achievements.${toast.achievementId}.title`)}
              </span>
              <span className="mt-0.5 block text-[11px] leading-snug text-[#c9c1a8]">
                {t(`achievements.${toast.achievementId}.description`)}
              </span>
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default AchievementToaster
