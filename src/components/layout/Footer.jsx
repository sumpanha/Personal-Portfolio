import { ArrowUp, Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaTelegramPlane } from 'react-icons/fa'
import { PROFILE } from '../../data/profile'

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <p className="site-footer-name">{PROFILE.name}</p>
          <p className="meta-text">Phnom Penh, Cambodia · Software Engineering Student &amp; Developer</p>
          <p className="site-footer-note">
            Built with React 19, Vite &amp; Tailwind CSS v4 — with a hand-built voxel Phnom Penh.
          </p>
        </div>

        <div className="site-footer-links">
          <a
            className="icon-btn"
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub · @sumpanha"
          >
            <FaGithub size={17} aria-hidden="true" />
          </a>
          <a
            className="icon-btn"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn · Sum Panha"
          >
            <FaLinkedinIn size={16} aria-hidden="true" />
          </a>
          {PROFILE.telegram && (
            <a
              className="icon-btn"
              href={PROFILE.telegram}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on Telegram"
              title={`Telegram · ${PROFILE.telegramHandle || 'Chat'}`}
            >
              <FaTelegramPlane size={16} aria-hidden="true" />
            </a>
          )}
          <a
            className="icon-btn"
            href={`mailto:${PROFILE.email}`}
            aria-label="Send an email"
            title={PROFILE.email}
          >
            <Mail size={17} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={14} aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
      <p className="site-footer-copy">© {new Date().getFullYear()} Sum Panha · panha.dev</p>
    </footer>
  )
}
