import { useCallback, useEffect, useRef, useState } from 'react'
import { SoundContext } from './contexts'

const SOUND_STORAGE_KEY = 'portfolio_sound_v1'
let audioContext = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const AudioCtor = window.AudioContext || window.webkitAudioContext
  if (!AudioCtor) return null
  if (!audioContext) audioContext = new AudioCtor()
  if (audioContext.state === 'suspended') {
    audioContext.resume().catch(() => {})
  }
  return audioContext
}

function playTone(ctx, { freq, to, type = 'square', start = 0, duration = 0.08, volume = 0.04 }) {
  const now = ctx.currentTime + start
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(freq, now)
  if (to) osc.frequency.exponentialRampToValueAtTime(to, now + duration)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(now)
  osc.stop(now + duration + 0.03)
}

function synth(ctx, name) {
  switch (name) {
    case 'toggle':
      playTone(ctx, { freq: 440, to: 660, duration: 0.09, volume: 0.035 })
      playTone(ctx, { freq: 660, to: 880, start: 0.07, duration: 0.09, volume: 0.03 })
      break
    case 'select':
      playTone(ctx, { freq: 620, duration: 0.06, volume: 0.035 })
      playTone(ctx, { freq: 930, start: 0.06, duration: 0.08, volume: 0.03 })
      break
    case 'click':
      playTone(ctx, { freq: 520, to: 420, duration: 0.05, volume: 0.03 })
      break
    case 'meow':
      playTone(ctx, { freq: 620, to: 880, type: 'triangle', duration: 0.12, volume: 0.05 })
      playTone(ctx, { freq: 880, to: 560, type: 'triangle', start: 0.11, duration: 0.16, volume: 0.045 })
      break
    case 'achievement':
      playTone(ctx, { freq: 523.25, duration: 0.11, volume: 0.038 })
      playTone(ctx, { freq: 659.25, start: 0.1, duration: 0.11, volume: 0.038 })
      playTone(ctx, { freq: 783.99, start: 0.2, duration: 0.11, volume: 0.038 })
      playTone(ctx, { freq: 1046.5, start: 0.3, duration: 0.2, volume: 0.042 })
      break
    default:
      break
  }
}

function getInitialEnabled() {
  try {
    return window.localStorage.getItem(SOUND_STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

export function SoundProvider({ children }) {
  const [soundEnabled, setSoundEnabled] = useState(getInitialEnabled)
  const enabledRef = useRef(soundEnabled)

  useEffect(() => {
    enabledRef.current = soundEnabled
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? 'on' : 'off')
    } catch {
      // ignore storage errors
    }
  }, [soundEnabled])

  const playSound = useCallback((name) => {
    if (!enabledRef.current) return
    const ctx = getAudioContext()
    if (!ctx) return
    try {
      synth(ctx, name)
    } catch {
      // Audio is an enhancement; never block the UI
    }
  }, [])

  const toggleSound = () => {
    const next = !enabledRef.current
    enabledRef.current = next
    setSoundEnabled(next)
    if (next) {
      const ctx = getAudioContext()
      if (ctx) {
        try {
          synth(ctx, 'select')
        } catch {
          // ignore
        }
      }
    }
  }

  return (
    <SoundContext.Provider value={{ soundEnabled, toggleSound, playSound }}>
      {children}
    </SoundContext.Provider>
  )
}
