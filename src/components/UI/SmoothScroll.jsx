import { useEffect } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from 'framer-motion'
import { getLenis, setLenisInstance } from '../../utils/smoothScroll'

const EASE = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
const HEADER_OFFSET = 88

function SmoothScroll() {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    // Refreshing should always land on the homepage, never on a previous section.
    try {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual'
      }
    } catch {
      // ignore restricted history APIs
    }

    const cleanUrl = `${window.location.pathname}${window.location.search}`
    if (window.location.hash) {
      try {
        window.history.replaceState(null, '', cleanUrl)
      } catch {
        // ignore
      }
    }

    let lenis = null

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: EASE,
        lerp: 0.075,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.15,
        syncTouch: false,
        autoRaf: false,
        anchors: false,
        prevent: (node) =>
          Boolean(
            node?.hasAttribute?.('data-lenis-prevent') ||
              node?.closest?.('[data-lenis-prevent]'),
          ),
      })
      setLenisInstance(lenis)
    }

    // Always start at the top (homepage) on load / refresh.
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true })
    } else {
      window.scrollTo(0, 0)
    }

    let rafId = 0
    if (lenis) {
      const raf = (time) => {
        lenis.raf(time)
        rafId = window.requestAnimationFrame(raf)
      }
      rafId = window.requestAnimationFrame(raf)
    }

    const scrollToSection = (target) => {
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.25 })
        return
      }
      const top =
        target === 0
          ? 0
          : target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
      window.scrollTo({
        top: Math.max(0, top),
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    }

    const handleClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const anchor = event.target.closest?.('a[href]')
      if (!anchor) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return
      if (anchor.dataset.noSmoothScroll !== undefined) return

      const href = anchor.getAttribute('href')
      if (
        !href ||
        href === '#' ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:')
      ) {
        return
      }

      let url
      try {
        url = new URL(href, window.location.href)
      } catch {
        return
      }
      if (url.origin !== window.location.origin) return
      if (!url.hash) return

      const id = decodeURIComponent(url.hash.slice(1))
      const target = document.getElementById(id)
      if (id === 'home' || !id) {
        event.preventDefault()
        scrollToSection(0)
        return
      }
      if (!target) return

      event.preventDefault()
      scrollToSection(target)
    }

    document.addEventListener('click', handleClick)

    // Re-assert homepage position after first paint (fonts/images can shift layout).
    let topTimer = 0
    if ('requestAnimationFrame' in window) {
      topTimer = window.setTimeout(() => {
        if (lenis) {
          lenis.scrollTo(0, { immediate: true, force: true })
        } else {
          window.scrollTo(0, 0)
        }
      }, 80)
    }

    return () => {
      window.clearTimeout(topTimer)
      window.cancelAnimationFrame(rafId)
      document.removeEventListener('click', handleClick)
      if (lenis) {
        lenis.destroy()
        if (getLenis() === lenis) setLenisInstance(null)
      }
    }
  }, [reducedMotion])

  return null
}

export default SmoothScroll
