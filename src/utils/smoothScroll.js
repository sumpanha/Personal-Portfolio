let lenisInstance = null

export function setLenisInstance(instance) {
  lenisInstance = instance
}

export function getLenis() {
  return lenisInstance
}

export function scrollToTop(options = {}) {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 1.1, ...options })
    return
  }
  window.scrollTo({ top: 0, behavior: options.immediate ? 'auto' : 'smooth' })
}

export function scrollToTarget(target, options = {}) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.1, ...options })
    return
  }
  const element =
    typeof target === 'string' ? document.querySelector(target) : target
  if (typeof target === 'number') {
    window.scrollTo({
      top: target,
      behavior: options.immediate ? 'auto' : 'smooth',
    })
    return
  }
  if (!element) return
  const top =
    element.getBoundingClientRect().top + window.scrollY + (options.offset || 0)
  window.scrollTo({ top, behavior: options.immediate ? 'auto' : 'smooth' })
}

export function stopSmoothScroll() {
  lenisInstance?.stop()
}

export function startSmoothScroll() {
  lenisInstance?.start()
}
