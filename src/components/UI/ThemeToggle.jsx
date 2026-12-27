import { useLanguage } from '../../hooks/useLanguage'
import { useThemeControl } from '../../hooks/useThemeControl'
import PixelArt from '../Pixel/PixelArt'
import { ART_PALETTES, PATTERNS } from '../Pixel/pixelArtData'

function ThemeToggle({ className = '', compact = false }) {
  const { theme, toggleTheme } = useThemeControl()
  const { t } = useLanguage()
  const isNight = theme === 'night'
  const label = isNight ? t('theme.switchToDay') : t('theme.switchToNight')

  const width = compact ? 60 : 70
  const knobWidth = compact ? 24 : 28
  const knobLeft = isNight ? width - knobWidth - 7 : 3
  const iconWidth = compact ? 14 : 16
  const moonWidth = compact ? 12 : 14

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isNight}
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      style={{ width, height: 32 }}
      className={`relative shrink-0 cursor-pointer rounded-lg border-2 border-[var(--border-strong)] bg-[var(--surface-2)] transition-colors hover:border-[var(--accent)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute rounded-md border border-[var(--accent)] bg-[var(--surface)] shadow-[0_2px_0_var(--accent-strong)] transition-[left] duration-300 ease-out"
        style={{ left: knobLeft, top: 2, width: knobWidth, height: 24 }}
      />
      <span
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-[3px]"
        aria-hidden="true"
      >
        <span
          className="flex items-center justify-center"
          style={{ width: knobWidth }}
        >
          <PixelArt
            pattern={PATTERNS.sun}
            palette={ART_PALETTES.sun}
            width={iconWidth}
            className={`transition-opacity ${isNight ? 'opacity-45' : 'opacity-100'}`}
          />
        </span>
        <span
          className="flex items-center justify-center"
          style={{ width: knobWidth }}
        >
          <PixelArt
            pattern={PATTERNS.moon}
            palette={ART_PALETTES.moon}
            width={moonWidth}
            className={`transition-opacity ${isNight ? 'opacity-100' : 'opacity-45'}`}
          />
        </span>
      </span>
    </button>
  )
}

export default ThemeToggle
