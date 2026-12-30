import { useCallback, useEffect, useRef, useState } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  Briefcase,
  Check,
  Copy,
  Download,
  GraduationCap,
  MapPin,
  MessageCircle,
} from 'lucide-react'
import Cover from '../cover/Cover'
import ProfileAvatar from '../avatar/ProfileAvatar'
import { PROFILE } from '../../data/profile'
import { useUI } from '../../context/UIContext'
import resumePdf from '../../assets/resume/SUMPANHA.pdf'

export default function ProfileHeader() {
  const { openMessenger, openTerminal, showToast } = useUI()
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)
  const headerRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ['start start', 'end start'],
  })
  const coverY = useTransform(scrollYProgress, [0, 1], [0, 42])
  const coverScale = useTransform(scrollYProgress, [0, 1], [1, 1.09])
  const coverOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.82])

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      const input = document.createElement('input')
      input.value = PROFILE.email
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }
    setCopied(true)
    showToast(`Email copied: ${PROFILE.email}`)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied(false), 2000)
  }, [showToast])

  return (
    <section ref={headerRef} className="profile-header fb-card" aria-label="Profile header">
      <motion.div
        className="cover-parallax"
        style={
          reduce
            ? undefined
            : { y: coverY, scale: coverScale, opacity: coverOpacity }
        }
      >
        <Cover onOpenTerminal={openTerminal} />
      </motion.div>

      <div className="profile-info">
        <div className="profile-avatar-col">
          <motion.div
            className="profile-avatar-wrap"
            initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.82, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : { type: 'spring', stiffness: 260, damping: 22, delay: 0.06 }
            }
          >
            <ProfileAvatar />
            <span
              className="avatar-status-dot"
              title="Online — open to backend / full-stack internships"
              aria-label="Online status: open to backend and full-stack internships"
              role="img"
            />
          </motion.div>
        </div>

        <motion.div
          className="profile-main"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <div className="profile-topline">
            <div className="profile-identity">
              <div className="profile-name-row">
                <h1 className="profile-name">{PROFILE.name}</h1>
                <span className="chip chip-blue profile-role-chip">{PROFILE.title}</span>
              </div>
              <p className="profile-roleline">{PROFILE.role}</p>
              <p className="profile-metaline">
                <span className="profile-meta-item">
                  <GraduationCap size={15} aria-hidden="true" />
                  {PROFILE.university}
                </span>
                <span className="profile-meta-dot" aria-hidden="true" />
                <span className="profile-meta-item">
                  <MapPin size={15} aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span className="profile-meta-dot" aria-hidden="true" />
                <span className="profile-meta-item">
                  <Briefcase size={15} aria-hidden="true" />
                  Lead Developer · Edunity
                </span>
              </p>
              <p className="profile-availability">
                <span className="profile-online-dot" aria-hidden="true" />
                {PROFILE.status}
              </p>
            </div>

            <div className="profile-actions">
              <button type="button" className="btn btn-primary" onClick={openMessenger}>
                <MessageCircle size={17} aria-hidden="true" />
                Message
              </button>
              <a
                className="btn btn-secondary"
                href={resumePdf}
                download="Sum-Panha-CV.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <Download size={17} aria-hidden="true" />
                Download CV
              </a>
              <button
                type="button"
                className="icon-btn"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
                title={copied ? 'Copied!' : `Copy ${PROFILE.email}`}
              >
                {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
