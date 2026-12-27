import { useRef, useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'

const BLOCK_COUNT = 32

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const [built, setBuilt] = useState(1)
  const lastBuiltRef = useRef(1)

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = Math.max(1, Math.min(BLOCK_COUNT, Math.ceil(value * BLOCK_COUNT)))
    if (next !== lastBuiltRef.current) {
      lastBuiltRef.current = next
      setBuilt(next)
    }
  })

  return (
    <div className="world-progress" aria-hidden="true">
      {Array.from({ length: BLOCK_COUNT }, (_, index) => (
        <span
          key={index}
          className={`world-progress-block pixel-block-grass ${
            index < built ? 'is-built' : 'is-pending'
          }`}
          style={{
            height: `${7 + ((index * 5) % 3) * 2}px`,
            transitionDelay: `${(index % 4) * 12}ms`,
          }}
        />
      ))}
    </div>
  )
}

export default ScrollProgress
