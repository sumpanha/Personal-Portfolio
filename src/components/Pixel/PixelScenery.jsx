import { motion, useReducedMotion } from 'framer-motion'
import PixelArt from './PixelArt'
import { ART_PALETTES, PATTERNS } from './pixelArtData'

export function PixelTerrain({
  blocks = 32,
  minHeight = 16,
  variance = 12,
  animated = false,
  className = '',
  style,
}) {
  const reduced = useReducedMotion()
  const heights = Array.from({ length: blocks }, (_, index) => {
    const wave =
      Math.abs(Math.sin(index * 0.72) * 0.55 + Math.sin(index * 0.23 + 1.2) * 0.45)
    return Math.round(minHeight + wave * variance)
  })

  return (
    <div
      className={`terrain-strip ${className}`}
      style={style}
      aria-hidden="true"
    >
      {heights.map((height, index) => {
        const grassHeight = Math.max(6, Math.round(height * 0.36))
        const dirtHeight = Math.max(4, height - grassHeight)
        const shouldAnimate = animated && !reduced
        const Column = shouldAnimate ? motion.div : 'div'
        const motionProps = shouldAnimate
          ? {
              initial: { scaleY: 0.35, opacity: 0, y: 6 },
              whileInView: { scaleY: 1, opacity: 1, y: 0 },
              viewport: { once: true, amount: 0.25 },
              transition: {
                duration: 0.34,
                delay: Math.min(index * 0.018, 0.46),
                ease: [0.22, 1, 0.36, 1],
              },
            }
          : {}

        return (
          <Column
            key={index}
            className="terrain-column"
            style={{ height }}
            {...motionProps}
          >
            <div
              className="pixel-block-grass"
              style={{ height: grassHeight }}
            />
            <div className="pixel-block-dirt" style={{ height: dirtHeight }} />
          </Column>
        )
      })}
    </div>
  )
}

export function PixelFlower({
  color = '#e2574c',
  width = 18,
  delay = 0,
  className = '',
  style,
  animated = true,
  bud = false,
}) {
  const reduced = useReducedMotion()
  const art = (
    <PixelArt
      pattern={bud ? PATTERNS.flowerBud : PATTERNS.flower}
      palette={{ p: color, y: '#f6c445', g: 'var(--grass-dark, #3f8f4f)' }}
      width={width}
    />
  )

  if (!animated || reduced) {
    return (
      <span
        className={`pixel-flower inline-block ${className}`}
        style={style}
        aria-hidden="true"
      >
        {art}
      </span>
    )
  }

  return (
    <motion.span
      className={`pixel-flower inline-block ${className}`}
      style={style}
      aria-hidden="true"
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 16,
        delay,
      }}
    >
      {art}
    </motion.span>
  )
}

export function PixelButterfly({
  color = '#f0a23c',
  left = '20%',
  top = '30%',
  duration = 16,
  delay = 0,
  width = 26,
  className = '',
}) {
  const palette = { p: color, b: '#3b352f' }
  return (
    <span
      className={`pixel-butterfly ${className}`}
      style={{
        left,
        top,
        '--dur': `${duration}s`,
        '--d': `${delay}s`,
      }}
      aria-hidden="true"
    >
      <span className="relative block" style={{ width, height: Math.round((width * 5) / 7) }}>
        <span className="butterfly-frame-a absolute inset-0">
          <PixelArt pattern={PATTERNS.butterflyA} palette={palette} width={width} />
        </span>
        <span className="butterfly-frame-b absolute inset-0">
          <PixelArt pattern={PATTERNS.butterflyB} palette={palette} width={width} />
        </span>
      </span>
    </span>
  )
}

export function PixelCampfire({ className = '' }) {
  return (
    <span
      className={`relative inline-flex items-end justify-center ${className}`}
      aria-hidden="true"
    >
      <span className="campfire-glow -bottom-6 left-1/2 -translate-x-1/2" />
      <PixelArt
        pattern={PATTERNS.campfire}
        palette={ART_PALETTES.campfire}
        width={46}
        className="campfire-flame relative"
      />
    </span>
  )
}

export function PixelLantern({ width = 26, className = '' }) {
  return (
    <span className={`pixel-lantern inline-flex ${className}`} aria-hidden="true">
      <PixelArt
        pattern={PATTERNS.lantern}
        palette={ART_PALETTES.lantern}
        width={width}
      />
    </span>
  )
}

export function PixelSun({ width = 44, className = '' }) {
  return (
    <PixelArt
      pattern={PATTERNS.sun}
      palette={ART_PALETTES.sun}
      width={width}
      className={className}
    />
  )
}

export function PixelMoon({ width = 36, className = '' }) {
  return (
    <PixelArt
      pattern={PATTERNS.moon}
      palette={ART_PALETTES.moon}
      width={width}
      className={className}
    />
  )
}

export function PixelCloud({ width = 96, className = '', style }) {
  return (
    <PixelArt
      pattern={PATTERNS.cloud}
      palette={ART_PALETTES.cloud}
      width={width}
      className={className}
      style={style}
    />
  )
}

export function PixelBunny({ width = 44, className = '' }) {
  return (
    <PixelArt
      pattern={PATTERNS.bunny}
      palette={ART_PALETTES.bunny}
      width={width}
      className={className}
    />
  )
}

export function PixelGrassDivider({ className = '' }) {
  return (
    <div
      className={`pointer-events-none relative h-9 w-full select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <PixelTerrain
        blocks={36}
        minHeight={8}
        variance={11}
        animated
        className="absolute inset-x-0 bottom-0 h-full"
      />
      <PixelFlower
        color="#e2574c"
        width={14}
        delay={0.15}
        className="absolute bottom-[38%] left-[14%]"
      />
      <PixelFlower
        color="#f0c34a"
        width={12}
        delay={0.25}
        className="absolute bottom-[30%] left-[46%] hidden sm:inline-block"
      />
      <PixelFlower
        color="#ef8fb0"
        width={14}
        delay={0.32}
        className="absolute bottom-[36%] right-[16%]"
      />
    </div>
  )
}
