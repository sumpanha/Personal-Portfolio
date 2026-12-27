import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

function RevealWord({ children, progress, start, end, isLast }) {
  const opacity = useTransform(progress, [start, end], [0, 1])
  const y = useTransform(progress, [start, end], [18, 0])

  return (
    <motion.span
      className="inline-block will-change-transform"
      style={{
        opacity,
        y,
        marginRight: isLast ? 0 : '0.28em',
      }}
    >
      {children}
    </motion.span>
  )
}

function ScrollTextReveal({ text, as: Tag = 'span', className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.95', 'start 0.55'],
  })

  if (reduced || typeof text !== 'string') {
    return (
      <Tag ref={ref} className={className}>
        {text}
      </Tag>
    )
  }

  const words = text.trim().split(/\s+/).filter(Boolean)

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, index) => {
        const start = (index / Math.max(1, words.length)) * 0.72
        const end = Math.min(1, start + 0.28)
        return (
          <RevealWord
            key={`${word}-${index}`}
            progress={scrollYProgress}
            start={start}
            end={end}
            isLast={index === words.length - 1}
          >
            {word}
          </RevealWord>
        )
      })}
    </Tag>
  )
}

export default ScrollTextReveal
