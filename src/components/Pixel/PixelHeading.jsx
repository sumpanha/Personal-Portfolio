import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import ScrollTextReveal from './ScrollTextReveal'

export function PixelReveal({
  children,
  className = '',
  tileColor = 'var(--bg)',
  cols = 10,
  rows = 3,
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  const tiles = Array.from({ length: cols * rows })

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <motion.div className="inline-block">{children}</motion.div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}
      >
        {tiles.map((_, index) => {
          const row = Math.floor(index / cols)
          const col = index % cols
          return (
            <motion.span
              key={index}
              initial={{ opacity: 1, scale: 1 }}
              animate={
                inView
                  ? { opacity: 0, scale: 0.35 }
                  : { opacity: 1, scale: 1 }
              }
              transition={{
                duration: 0.28,
                delay: 0.04 + col * 0.02 + row * 0.03,
                ease: 'easeOut',
              }}
              style={{ background: tileColor }}
            />
          )
        })}
      </span>
    </div>
  )
}

function PixelHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  size = 'md',
  as: Tag = 'h2',
  className = '',
  subtitleClassName = '',
}) {
  const alignment =
    align === 'center' ? 'items-center text-center' : 'items-start text-left'
  const titleSize =
    size === 'lg'
      ? 'text-3xl sm:text-4xl'
      : 'text-2xl sm:text-3xl'

  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow ? (
        <p className="section-eyebrow">
          <span className="pixel-dot" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
      ) : null}

      <PixelReveal className={eyebrow ? 'mt-2.5' : ''}>
        <ScrollTextReveal
          as={Tag}
          text={title}
          className={`font-display font-bold tracking-tight text-[var(--text-strong)] ${titleSize}`}
        />
      </PixelReveal>

      {subtitle ? (
        <ScrollTextReveal
          as="p"
          text={subtitle}
          className={`mt-2.5 max-w-xl text-sm text-[var(--text-muted)] sm:text-base ${subtitleClassName}`}
        />
      ) : null}
    </div>
  )
}

export default PixelHeading
