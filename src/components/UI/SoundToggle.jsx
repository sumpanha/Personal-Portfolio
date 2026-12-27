import { Volume2, VolumeX } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { useSound } from '../../hooks/useSound'

function SoundToggle({ className = '' }) {
  const { soundEnabled, toggleSound } = useSound()
  const { t } = useLanguage()
  const label = soundEnabled ? t('sound.disable') : t('sound.enable')

  return (
    <button
      type="button"
      aria-pressed={soundEnabled}
      aria-label={label}
      title={label}
      onClick={toggleSound}
      className={`icon-button relative h-8 w-8 shrink-0 cursor-pointer ${className}`}
    >
      {soundEnabled ? (
        <Volume2 size={15} aria-hidden="true" />
      ) : (
        <VolumeX size={15} aria-hidden="true" />
      )}
      <span
        aria-hidden="true"
        className={`absolute right-1 top-1 h-1.5 w-1.5 rounded-full transition-colors ${
          soundEnabled ? 'bg-[var(--accent)]' : 'bg-[var(--text-subtle)] opacity-50'
        }`}
      />
    </button>
  )
}

export default SoundToggle
