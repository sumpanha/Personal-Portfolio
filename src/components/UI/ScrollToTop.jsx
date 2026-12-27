import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { useSound } from '../../hooks/useSound'
import { scrollToTop as smoothScrollToTop } from '../../utils/smoothScroll'

function ScrollToTop() {
  const { t } = useLanguage()
  const { playSound } = useSound()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const distanceFromBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight)
      setVisible(window.scrollY > 520 && distanceFromBottom > 120)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    playSound('click')
    smoothScrollToTop()
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={t('accessibility.scrollToTop')}
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.75 }}
          transition={{ duration: 0.18 }}
          className="fixed bottom-6 right-6 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border-2 border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-[0_3px_0_var(--border-strong)] transition-transform hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent-strong)]"
        >
          <ArrowUp size={17} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default ScrollToTop
