import { useEffect, useRef, useState } from 'react'

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, summary, [role="button"], [role="switch"], [role="tab"], [tabindex]'

function SwordCursor() {
  const cursorRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!finePointer.matches) return undefined

    ;['/sword-cursor.png', '/sword-cursor-active.png'].forEach((src) => {
      const image = new Image()
      image.src = src
    })

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const follow = reducedMotion ? 1 : 0.36

    document.documentElement.classList.add('has-sword-cursor')

    let rafId = 0
    let nextX = window.innerWidth / 2
    let nextY = window.innerHeight / 2
    let currentX = nextX
    let currentY = nextY
    let started = false

    const render = () => {
      currentX += (nextX - currentX) * follow
      currentY += (nextY - currentY) * follow
      const el = cursorRef.current
      if (el) {
        // The blade tip sits at pixel (1, 30) of the 32×32 cursor sprite.
        el.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-1px, -30px)`
      }
      rafId = window.requestAnimationFrame(render)
    }

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return
      nextX = event.clientX
      nextY = event.clientY
      if (!started) {
        started = true
        currentX = nextX
        currentY = nextY
        setVisible(true)
      }
      setHovering(Boolean(event.target.closest?.(INTERACTIVE_SELECTOR)))
    }

    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch') return
      setPressed(true)
    }
    const handlePointerUp = () => setPressed(false)
    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerup', handlePointerUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleLeave)
    document.documentElement.addEventListener('mouseenter', handleEnter)
    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      document.documentElement.removeEventListener('mouseleave', handleLeave)
      document.documentElement.removeEventListener('mouseenter', handleEnter)
      document.documentElement.classList.remove('has-sword-cursor')
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`sword-cursor ${visible ? 'is-visible' : ''} ${
        hovering ? 'is-hovering' : ''
      } ${pressed ? 'is-pressed' : ''}`}
    >
      <img
        src={hovering ? '/sword-cursor-active.png' : '/sword-cursor.png'}
        alt=""
        draggable="false"
      />
    </div>
  )
}

export default SwordCursor
