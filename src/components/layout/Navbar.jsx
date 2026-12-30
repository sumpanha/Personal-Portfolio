import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { Activity, Check, FolderKanban, Home, Monitor, Moon, Search, Sun } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { useUI } from '../../context/UIContext'
import { useThemeMode } from '../../hooks/useThemeMode'
import { PROFILE } from '../../data/profile'
import SearchBox from './SearchBox'

function formatCambodiaTime(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Phnom_Penh',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date)
  } catch {
    return ''
  }
}

const THEME_OPTIONS = [
  { id: 'light', label: 'Light', hint: 'Sunset cover, bright interface', Icon: Sun },
  { id: 'dark', label: 'Dark', hint: 'Starry night cover, dark interface', Icon: Moon },
  { id: 'auto', label: 'Auto', hint: 'Follows Phnom Penh time', Icon: Monitor },
]

function ThemeMenu() {
  const { mode, resolvedTheme, setMode } = useThemeMode()
  const [open, setOpen] = useState(false)
  const [time, setTime] = useState(() => formatCambodiaTime())
  const rootRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    setTime(formatCambodiaTime())
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    const timer = window.setInterval(() => setTime(formatCambodiaTime()), 30000)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      window.clearInterval(timer)
    }
  }, [open])

  const ActiveIcon = resolvedTheme === 'dark' ? Moon : Sun

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        className="icon-btn icon-btn-plain nav-icon-btn"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Appearance: ${mode} mode`}
        data-tip={mode === 'auto' ? 'Theme · Auto' : `Theme · ${mode === 'dark' ? 'Dark' : 'Light'}`}
      >
        <ActiveIcon size={19} aria-hidden="true" />
      </button>
      {open && (
        <div className="theme-menu" role="menu" aria-label="Appearance">
          <p className="theme-menu-title">Appearance</p>
          {THEME_OPTIONS.map(({ id, label, hint, Icon }) => {
            const active = mode === id
            return (
              <button
                key={id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                className={`theme-option ${active ? 'is-active' : ''}`}
                onClick={() => {
                  setMode(id)
                  setOpen(false)
                }}
              >
                <span className="theme-option-icon">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <span className="theme-option-text">
                  <span className="theme-option-label">{label}</span>
                  <span className="theme-option-hint">
                    {id === 'auto' ? `Phnom Penh · ${time}` : hint}
                  </span>
                </span>
                {active && <Check size={16} className="theme-option-check" aria-hidden="true" />}
              </button>
            )
          })}
          <p className="theme-menu-foot">
            Currently {resolvedTheme === 'dark' ? 'night' : 'day'} in Phnom Penh · {time}
          </p>
        </div>
      )}
    </div>
  )
}

function BrandMark() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="9.5" height="9.5" rx="2.2" fill="#0866ff" />
      <rect x="12.5" y="2" width="9.5" height="9.5" rx="2.2" fill="#ffd166" />
      <rect x="2" y="12.5" width="9.5" height="9.5" rx="2.2" fill="#31a24c" />
      <rect x="12.5" y="12.5" width="9.5" height="9.5" rx="2.2" fill="#f0284a" />
      <rect x="5" y="5" width="3.5" height="3.5" fill="#ffffff" opacity="0.85" />
    </svg>
  )
}

export default function Navbar() {
  const ui = useUI()
  const { view, tab, goHome, goToTab, goToActivity } = ui
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const desktopSearchRef = useRef(null)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return
      event.preventDefault()
      if (window.matchMedia('(max-width: 767px)').matches) {
        setMobileSearchOpen(true)
      } else {
        desktopSearchRef.current?.focus()
        desktopSearchRef.current?.select?.()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!mobileSearchOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileSearchOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileSearchOpen])

  const activeId = view === 'activity' ? 'activity' : tab === 'projects' ? 'projects' : 'home'

  const navItems = [
    { id: 'home', label: 'Home', Icon: Home, onClick: goHome },
    {
      id: 'projects',
      label: 'Projects',
      Icon: FolderKanban,
      onClick: () => goToTab('projects', { scroll: true }),
    },
    { id: 'activity', label: 'Developer activity', shortLabel: 'Activity', Icon: Activity, onClick: goToActivity },
  ]

  return (
    <>
      <header className="site-nav">
        <div className="site-nav-inner">
          <button type="button" className="brand" onClick={goHome} aria-label="panha.dev — go to home">
            <span className="brand-mark">
              <BrandMark />
            </span>
            <span className="brand-text">
              panha<span className="brand-accent">.dev</span>
            </span>
          </button>

          <nav className="nav-center" aria-label="Primary">
            {navItems.map(({ id, label, Icon, onClick }) => {
              const active = activeId === id
              return (
                <button
                  key={id}
                  type="button"
                  className={`nav-item ${active ? 'nav-item-active' : ''}`}
                  aria-label={label}
                  aria-current={active ? 'page' : undefined}
                  onClick={onClick}
                >
                  <Icon size={19} aria-hidden="true" />
                  <span className="nav-item-label">{label}</span>
                  {active && (
                    <motion.span
                      layoutId="navActiveBar"
                      className="nav-active-bar"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          <div className="nav-right">
            <div className="nav-search">
              <SearchBox inputRef={desktopSearchRef} id="desktop-site-search" />
            </div>
            <button
              type="button"
              className="icon-btn icon-btn-plain nav-icon-btn nav-search-mobile"
              aria-label="Search"
              onClick={() => setMobileSearchOpen(true)}
            >
              <Search size={19} aria-hidden="true" />
            </button>
            <a
              className="icon-btn icon-btn-plain nav-icon-btn nav-social-link"
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              data-tip="GitHub · @sumpanha"
            >
              <FaGithub size={18} aria-hidden="true" />
            </a>
            <a
              className="icon-btn icon-btn-plain nav-icon-btn nav-social-link"
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              data-tip="LinkedIn · Sum Panha"
            >
              <FaLinkedinIn size={17} aria-hidden="true" />
            </a>
            <ThemeMenu />
          </div>
        </div>
      </header>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map(({ id, label, shortLabel, Icon, onClick }) => {
          const active = activeId === id
          return (
            <button
              key={id}
              type="button"
              className={`mobile-nav-item ${active ? 'is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
              onClick={onClick}
            >
              <Icon size={21} aria-hidden="true" />
              <span>{shortLabel || label}</span>
            </button>
          )
        })}
        <button
          type="button"
          className="mobile-nav-item"
          onClick={() => setMobileSearchOpen(true)}
        >
          <Search size={21} aria-hidden="true" />
          <span>Search</span>
        </button>
      </nav>

      {mobileSearchOpen &&
        createPortal(
          <div className="mobile-search-root" role="dialog" aria-modal="true" aria-label="Search">
            <div
              className="mobile-search-scrim"
              onClick={() => setMobileSearchOpen(false)}
              aria-hidden="true"
            />
            <div className="mobile-search-panel">
              <SearchBox
                autoFocus
                id="mobile-site-search"
                onDismiss={() => setMobileSearchOpen(false)}
                className="mobile-search-box"
              />
              <button
                type="button"
                className="mobile-search-cancel"
                onClick={() => setMobileSearchOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
