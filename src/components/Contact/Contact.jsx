import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MessageSquarePlus,
  Send,
  Sparkles,
} from 'lucide-react'
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../../data/social'
import { useLanguage } from '../../hooks/useLanguage'
import PixelHeading from '../Pixel/PixelHeading'

const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_5l989pf'
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_bhzoxxn'
const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'Obptut9xSyv23J5lR'

const GUESTBOOK_STORAGE_KEY = 'portfolio_guestbook_v1'

const AVATAR_THEMES = [
  { id: 'cobalt', bg: 'bg-cobalt', ring: 'ring-[#3b82f6]/30', swatch: '#2563eb' },
  { id: 'sky', bg: 'bg-[#0284c7]', ring: 'ring-[#38bdf8]/30', swatch: '#0284c7' },
  { id: 'cyan', bg: 'bg-[#0891b2]', ring: 'ring-[#67e8f9]/30', swatch: '#0891b2' },
  { id: 'navy', bg: 'bg-[#1e40af]', ring: 'ring-blue-500/30', swatch: '#1e40af' },
  { id: 'slate', bg: 'bg-slate-700', ring: 'ring-slate-400/25', swatch: '#334155' },
]

const SOCIAL_META = {
  GitHub: {
    handle: '@sumpanha',
    badgeClass:
      'border border-[var(--border-strong)] bg-[var(--text-strong)] text-[var(--bg)]',
  },
  LinkedIn: {
    handle: 'Sum Panha',
    badgeClass: 'bg-[#0a66c2] text-white',
  },
  TikTok: {
    handle: '@ichimaru046',
    badgeClass:
      'border border-[var(--border-strong)] bg-[var(--surface-3)] text-[var(--text-strong)]',
  },
  Email: {
    handle: CONTACT_EMAIL,
    badgeClass: 'bg-[var(--accent)] text-[var(--accent-contrast)]',
  },
}

const DEFAULT_COMMENTS = [
  {
    id: 'seed-author-welcome',
    name: 'Sum Panha',
    message:
      'Welcome to my portfolio! Feel free to browse my Java/Spring Boot & full-stack builds above, or leave a quick hello below.',
    theme: 'cobalt',
    isAuthor: true,
    createdAt: 'Pinned',
  },
]

function loadStoredComments() {
  try {
    const raw = window.localStorage.getItem(GUESTBOOK_STORAGE_KEY)
    if (!raw) return DEFAULT_COMMENTS
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_COMMENTS
    return parsed
  } catch {
    return DEFAULT_COMMENTS
  }
}

function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

function Contact() {
  const { t } = useLanguage()

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef(null)

  const [comments, setComments] = useState(() => loadStoredComments())
  const [commentForm, setCommentForm] = useState({
    name: '',
    message: '',
    theme: 'cobalt',
  })

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(comments))
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [comments])

  const handleChange = (e) => {
    if (status === 'success' || status === 'error') setStatus('idle')
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const scheduleCopiedReset = () => {
    setCopied(true)
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800)
  }

  const handleCopyEmail = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      scheduleCopiedReset()
    } catch {
      const input = document.createElement('input')
      input.value = CONTACT_EMAIL
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      scheduleCopiedReset()
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'submitting') return

    setStatus('submitting')

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY,
      )
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('error')
    }
  }

  const handleCommentSubmit = (e) => {
    e.preventDefault()
    const cleanName = commentForm.name.trim()
    const cleanMessage = commentForm.message.trim()
    if (!cleanName || !cleanMessage) return

    const newEntry = {
      id: `comment-${Date.now()}`,
      name: cleanName.slice(0, 40),
      message: cleanMessage.slice(0, 360),
      theme: commentForm.theme,
      isAuthor: false,
      createdAt: new Date().toISOString(),
    }

    setComments((prev) => [newEntry, ...prev])
    setCommentForm((prev) => ({ ...prev, name: '', message: '' }))
  }

  const formatTimestamp = (value) => {
    if (!value) return t('contact.justNow')
    if (value === 'Pinned') return 'Pinned'
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return value
    const diffMs = Date.now() - date.getTime()
    if (diffMs < 60_000) return t('contact.justNow')
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  const isSubmitting = status === 'submitting'
  const inputClass =
    'w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-2.5 text-sm text-[var(--text-strong)] placeholder:text-[var(--text-subtle)] transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)] disabled:opacity-60'

  return (
    <section
      id="contact"
      className="themed-section relative px-6 pb-20 pt-16 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="mb-11"
        >
          <PixelHeading
            eyebrow={t('contact.eyebrow')}
            title={t('contact.title')}
            subtitle={t('contact.subtitle')}
            align="center"
            size="lg"
            subtitleClassName="mx-auto"
          />
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Contact Form + Social Stack */}
          <motion.div
            initial={{ opacity: 0, y: 44, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6 lg:col-span-6"
          >
            {/* Send a Message Card */}
            <div className="surface-card p-6 sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent-strong)]">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold text-[var(--text-strong)]">
                  {t('contact.formTitle')}
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-semibold text-[var(--text)]"
                    >
                      {t('contact.nameLabel')}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder={t('contact.namePlaceholder')}
                      value={form.name}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      className={inputClass}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-semibold text-[var(--text)]"
                    >
                      {t('contact.emailLabel')}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder={t('contact.emailPlaceholder')}
                      value={form.email}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold text-[var(--text)]"
                  >
                    {t('contact.messageLabel')}
                  </label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    name="message"
                    placeholder={t('contact.messagePlaceholder')}
                    value={form.message}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    className={`resize-none ${inputClass}`}
                  />
                </div>

                {status === 'success' && (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--accent-strong)]"
                  >
                    <CheckCircle2 size={15} className="shrink-0" />
                    <span>{t('contact.success')}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-lg border border-[var(--danger)] bg-[var(--surface-2)] px-3.5 py-2.5 text-xs font-medium text-[var(--danger)]"
                  >
                    <AlertCircle size={15} className="shrink-0" />
                    <span>{t('contact.error')}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-pixel w-full cursor-pointer px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>{t('contact.sending')}</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>{t('contact.send')}</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Find Me Social Cards */}
            <div className="surface-card p-6 sm:p-7">
              <h3 className="mb-4 font-display text-lg font-bold text-[var(--text-strong)]">
                {t('contact.findMe')}
              </h3>

              <div className="grid gap-3 sm:grid-cols-2">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon, external }) => {
                  const meta = SOCIAL_META[label] || {
                    handle: label,
                    badgeClass:
                      'border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text-strong)]',
                  }
                  const isEmail = label === 'Email'

                  return (
                    <div
                      key={label}
                      className="group relative flex items-center justify-between gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-3 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
                    >
                      <a
                        href={href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noreferrer' : undefined}
                        className="flex min-w-0 flex-1 items-center gap-3"
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${meta.badgeClass}`}
                        >
                          <Icon size={15} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[var(--text-strong)]">
                            {label}
                          </p>
                          <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                            {meta.handle}
                          </p>
                        </div>
                      </a>

                      {isEmail ? (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                            copied
                              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]'
                              : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent-strong)]'
                          }`}
                        >
                          {copied ? (
                            <>
                              <Check size={11} aria-hidden="true" />
                              {t('contact.copied')}
                            </>
                          ) : (
                            <>
                              <Copy size={11} aria-hidden="true" />
                              {t('contact.copy')}
                            </>
                          )}
                        </button>
                      ) : (
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={label}
                          className="shrink-0 text-[var(--text-subtle)] transition-colors group-hover:text-[var(--accent-strong)]"
                        >
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Interactive Guestbook */}
          <motion.div
            initial={{ opacity: 0, y: 44, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.62, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card flex flex-col p-6 sm:p-7 lg:col-span-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent-strong)]">
                  <MessageSquarePlus size={18} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold text-[var(--text-strong)]">
                  {t('contact.guestbookTitle')}
                </h3>
              </div>

              <span className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--text-muted)]">
                {t('contact.guestbookList')} ({comments.length})
              </span>
            </div>

            {/* Guestbook Composer */}
            <form
              onSubmit={handleCommentSubmit}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="guestbook-name"
                    className="text-xs font-semibold text-[var(--text)]"
                  >
                    {t('contact.commentName')}
                  </label>
                  <input
                    id="guestbook-name"
                    type="text"
                    maxLength={40}
                    required
                    placeholder={t('contact.commentNamePlaceholder')}
                    value={commentForm.name}
                    onChange={(e) =>
                      setCommentForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-strong)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="guestbook-body"
                    className="text-xs font-semibold text-[var(--text)]"
                  >
                    {t('contact.commentBody')}
                  </label>
                  <textarea
                    id="guestbook-body"
                    rows="3"
                    maxLength={360}
                    required
                    placeholder={t('contact.commentPlaceholder')}
                    value={commentForm.message}
                    onChange={(e) =>
                      setCommentForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    className="resize-none rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-strong)] placeholder:text-[var(--text-subtle)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  {/* Avatar Accent Picker */}
                  <div
                    className="flex items-center gap-1.5"
                    role="group"
                    aria-label="Avatar color"
                  >
                    {AVATAR_THEMES.map((item) => {
                      const active = commentForm.theme === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setCommentForm((prev) => ({ ...prev, theme: item.id }))
                          }
                          aria-label={`Select ${item.id} avatar color`}
                          aria-pressed={active}
                          className={`h-5 w-5 cursor-pointer rounded-full transition-transform ${
                            active
                              ? 'scale-110 ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--surface-2)]'
                              : 'opacity-75 hover:opacity-100'
                          }`}
                          style={{ backgroundColor: item.swatch }}
                        />
                      )
                    })}
                  </div>

                  <button
                    type="submit"
                    className="btn-pixel cursor-pointer px-4 py-2 text-xs"
                  >
                    <Sparkles size={13} aria-hidden="true" />
                    <span>{t('contact.postComment')}</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Comments List */}
            <div className="mt-5 flex max-h-[385px] flex-col gap-3 overflow-y-auto pr-1"
              data-lenis-prevent>
              <AnimatePresence initial={false}>
                {comments.map((entry) => {
                  const avatarStyle =
                    AVATAR_THEMES.find((item) => item.id === entry.theme) ||
                    AVATAR_THEMES[0]

                  return (
                    <motion.article
                      key={entry.id}
                      initial={{ opacity: 0, y: -10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3.5 transition-colors hover:border-[var(--accent)]"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold text-white ring-4 ${avatarStyle.bg} ${avatarStyle.ring}`}
                      >
                        {getInitials(entry.name)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-semibold text-[var(--text-strong)]">
                              {entry.name}
                            </span>
                            {entry.isAuthor && (
                              <span className="rounded-md border border-[var(--accent)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-strong)]">
                                Author
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[10px] text-[var(--text-subtle)]">
                            {formatTimestamp(entry.createdAt)}
                          </span>
                        </div>

                        <p className="mt-1 break-words text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                          {entry.message}
                        </p>
                      </div>
                    </motion.article>
                  )
                })}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
