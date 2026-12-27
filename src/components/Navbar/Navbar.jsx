import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../../constants/navLinks'
import { useLanguage } from '../../hooks/useLanguage'
import PixelArt from '../Pixel/PixelArt'
import { ART_PALETTES, PATTERNS } from '../Pixel/pixelArtData'
import ThemeToggle from '../UI/ThemeToggle'
import SoundToggle from '../UI/SoundToggle'

function Navbar() {
  const { language, toggleLanguage, t } = useLanguage()
  const [activeSection, setActiveSection] = useState('home')
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const navLockUntilRef = useRef(0)

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1))

    const updateActive = () => {
      if (Date.now() < navLockUntilRef.current) return

      const scrollBottom = window.scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight
      if (docHeight - scrollBottom <= 48) {
        setActiveSection(ids[ids.length - 1])
        return
      }

      const triggerY = Math.min(280, window.innerHeight * 0.34)
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id
        }
      }
      setActiveSection(current)
    }

    const handleHashChange = () => {
      const hashId = window.location.hash.replace('#', '')
      if (ids.includes(hashId)) {
        navLockUntilRef.current = Date.now() + 700
        setActiveSection(hashId)
      }
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const handleSelectNav = (id) => {
    navLockUntilRef.current = Date.now() + 700
    setActiveSection(id)
  }

  const isKhmer = language === 'km'
  const langLabel = isKhmer ? t('language.switchToEnglish') : t('language.switchToKhmer')

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-[var(--nav-border)] bg-[var(--nav-bg)] px-3.5 py-2.5 shadow-[var(--shadow)] backdrop-blur-xl transition-colors duration-500">
        <a
          href="#home"
          onClick={() => handleSelectNav('home')}
          className="flex shrink-0 items-center gap-2 font-display text-sm font-bold tracking-tight text-[var(--text-strong)] sm:text-base"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-2)]">
            <PixelArt pattern={PATTERNS.leaf} palette={ART_PALETTES.leaf} width={14} />
          </span>
          <span>
            Sum Panha<span className="text-[var(--accent)]">.</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1)
            const isActive = activeSection === id
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleSelectNav(id)}
                className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? 'text-[var(--accent-contrast)]'
                    : 'text-[var(--nav-text)] hover:text-[var(--text-strong)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-[var(--accent)] shadow-[0_2px_0_var(--accent-strong)]"
                  />
                )}
                {t(`nav.${link.key}`)}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <SoundToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={langLabel}
            className="icon-button h-8 cursor-pointer px-2.5 font-mono text-[11px] font-medium"
          >
            <span className={isKhmer ? 'opacity-50' : 'font-semibold text-[var(--text-strong)]'}>
              EN
            </span>
            <span className="mx-1 opacity-40">/</span>
            <span className={isKhmer ? 'font-semibold text-[var(--text-strong)]' : 'opacity-50'}>
              KH
            </span>
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1.5 md:hidden">
          <SoundToggle />
          <ThemeToggle compact />
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={langLabel}
            className="icon-button h-8 cursor-pointer px-2 font-mono text-[11px] font-medium"
          >
            {isKhmer ? 'ខ្មែរ' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label={isMobileOpen ? t('accessibility.closeMenu') : t('accessibility.openMenu')}
            aria-expanded={isMobileOpen}
            className="icon-button h-8 w-8 cursor-pointer"
          >
            {isMobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[var(--nav-border)] bg-[var(--nav-bg)] p-2.5 shadow-[var(--shadow-strong)] backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const id = link.href.slice(1)
                const isActive = activeSection === id
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => {
                        handleSelectNav(id)
                        setIsMobileOpen(false)
                      }}
                      className={`block rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_2px_0_var(--accent-strong)]'
                          : 'text-[var(--nav-text)] hover:bg-[var(--surface-2)] hover:text-[var(--text-strong)]'
                      }`}
                    >
                      {t(`nav.${link.key}`)}
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
