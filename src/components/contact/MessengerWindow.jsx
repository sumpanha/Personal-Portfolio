import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  X,
} from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { useUI } from '../../context/UIContext'
import ProfileAvatar from '../avatar/ProfileAvatar'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_5l989pf'
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_bhzoxxn'
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'Obptut9xSyv23J5lR'

const EMPTY_FORM = { name: '', email: '', message: '' }

export default function MessengerWindow() {
  const { messengerOpen, openMessenger, closeMessenger, showToast } = useUI()
  const reducedMotion = useReducedMotion()
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!messengerOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMessenger()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [messengerOpen, closeMessenger])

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
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800)
  }, [showToast])

  const updateField = (field) => (event) => {
    if (status === 'success' || status === 'error') setStatus('idle')
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    if (!name || !email || !message) return

    setStatus('sending')
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          message,
        },
        EMAILJS_PUBLIC_KEY,
      )
      setStatus('success')
      setForm(EMPTY_FORM)
      showToast('Message sent — thank you!')
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('error')
    }
  }

  const sending = status === 'sending'
  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.name ? `Portfolio message from ${form.name}` : 'Portfolio message',
  )}&body=${encodeURIComponent(form.message || '')}`

  const panelTransition = reducedMotion
    ? { duration: 0.01 }
    : { type: 'spring', stiffness: 360, damping: 30, mass: 0.8 }

  const portalContent = (
    <AnimatePresence>
      {messengerOpen ? (
        <motion.aside
          key="messenger-panel"
          className="messenger-panel"
          role="dialog"
          aria-label="Message Sum Panha"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
          transition={panelTransition}
        >
          <header className="messenger-head">
            <div className="messenger-head-avatar">
              <ProfileAvatar />
              <span className="messenger-online-dot" aria-hidden="true" />
            </div>
            <div className="messenger-head-text">
              <p className="messenger-name">{PROFILE.name}</p>
              <p className="messenger-status">Backend &amp; Full-Stack Developer · replies by email</p>
            </div>
            <button
              type="button"
              className="messenger-close"
              onClick={closeMessenger}
              aria-label="Close message window"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div className="messenger-body">
            <div className="messenger-bubble-row">
              <div className="messenger-bubble-avatar">
                <ProfileAvatar />
              </div>
              <div className="messenger-bubble">
                <p>
                  Hi! Send a message right here and it will be delivered to my inbox by email. I
                  usually reply within a day or two.
                </p>
              </div>
            </div>

            <div className="messenger-email-line">
              <Mail size={14} aria-hidden="true" />
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <button
                type="button"
                className="messenger-copy-btn"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                title={copied ? 'Copied!' : 'Copy email'}
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              </button>
            </div>

            {status === 'success' && (
              <div className="messenger-alert messenger-alert-success" role="status">
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>Message sent — thanks! I&apos;ll reply to your email soon.</span>
              </div>
            )}

            {status === 'error' && (
              <div className="messenger-alert messenger-alert-error" role="alert">
                <AlertCircle size={17} aria-hidden="true" />
                <span>
                  Couldn&apos;t send right now. Please try again or{' '}
                  <a href={mailtoHref}>email me directly</a>.
                </span>
              </div>
            )}

            <form className="messenger-form" onSubmit={handleSubmit}>
              <label className="messenger-field">
                <span>Your name</span>
                <input
                  className="fb-input"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={updateField('name')}
                  placeholder="Your name"
                  autoComplete="name"
                  maxLength={80}
                  required
                  disabled={sending}
                />
              </label>
              <label className="messenger-field">
                <span>Your email</span>
                <input
                  className="fb-input"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateField('email')}
                  placeholder="you@example.com"
                  autoComplete="email"
                  maxLength={120}
                  required
                  disabled={sending}
                />
              </label>
              <label className="messenger-field">
                <span>Message</span>
                <textarea
                  className="fb-input messenger-textarea"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={updateField('message')}
                  placeholder="Hi Panha, I'd love to talk about…"
                  maxLength={1000}
                  required
                  disabled={sending}
                />
              </label>
              <button
                type="submit"
                className="btn btn-primary messenger-send"
                disabled={sending || !form.name.trim() || !form.email.trim() || !form.message.trim()}
              >
                {sending ? (
                  <>
                    <Loader2 size={16} className="spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    Send message
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.aside>
      ) : (
        <motion.button
          key="messenger-launcher"
          type="button"
          className="messenger-launcher"
          onClick={openMessenger}
          aria-label="Open message window"
          title="Message Sum Panha"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.2 }}
        >
          <MessageCircle size={24} aria-hidden="true" />
          <span className="messenger-launcher-label">Message</span>
          <span className="messenger-launcher-dot" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  )

  return createPortal(portalContent, document.body)
}
