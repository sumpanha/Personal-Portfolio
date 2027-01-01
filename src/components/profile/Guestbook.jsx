import { useEffect, useState } from 'react'
import { AlertCircle, Loader2, MessageSquarePlus, Send } from 'lucide-react'
import { useUI } from '../../context/UIContext'
import Reveal from '../common/Reveal'

const GUESTBOOK_STORAGE_KEY = 'portfolio_guestbook_v1'

const AVATAR_THEMES = [
  { id: 'cobalt', label: 'Cobalt' },
  { id: 'sky', label: 'Sky' },
  { id: 'cyan', label: 'Cyan' },
  { id: 'navy', label: 'Navy' },
  { id: 'slate', label: 'Slate' },
]

const DEFAULT_COMMENTS = [
  {
    id: 'seed-author-welcome',
    name: 'Sum Panha',
    message:
      'Welcome to my portfolio! Feel free to browse my projects above, or leave a quick hello below.',
    theme: 'cobalt',
    isAuthor: true,
    createdAt: 'Pinned',
  },
]

function sanitizeComments(list) {
  if (!Array.isArray(list) || list.length === 0) return DEFAULT_COMMENTS
  return list.map((entry) => ({
    ...entry,
    theme: AVATAR_THEMES.some((item) => item.id === entry.theme) ? entry.theme : 'cobalt',
  }))
}

function loadStoredComments() {
  try {
    const raw = window.localStorage.getItem(GUESTBOOK_STORAGE_KEY)
    if (!raw) return DEFAULT_COMMENTS
    return sanitizeComments(JSON.parse(raw))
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

function formatTimestamp(value) {
  if (!value) return 'just now'
  if (value === 'Pinned') return 'Pinned'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  const diffMs = Date.now() - date.getTime()
  if (diffMs < 60_000) return 'just now'
  const minutes = Math.floor(diffMs / 60_000)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function Guestbook() {
  const { showToast } = useUI()
  const [comments, setComments] = useState(loadStoredComments)
  const [form, setForm] = useState({ name: '', message: '', theme: 'cobalt', website: '' })
  const [backendLive, setBackendLive] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorText, setErrorText] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/comments', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.ok || !Array.isArray(data.comments)) return
        setComments(sanitizeComments(data.comments))
        setBackendLive(true)
      })
      .catch(() => {
        setBackendLive(false)
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(comments))
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [comments])

  const canSubmit = !submitting && form.name.trim().length > 0 && form.message.trim().length > 0

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submitting) return

    const cleanName = form.name.trim()
    const cleanMessage = form.message.trim()
    if (!cleanName || !cleanMessage) return

    setSubmitting(true)
    setErrorText('')

    try {
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          message: cleanMessage,
          theme: form.theme,
          website: form.website,
        }),
      })
      const data = await response.json().catch(() => null)

      if (response.ok && data?.ok) {
        if (Array.isArray(data.comments)) {
          setComments(sanitizeComments(data.comments))
        } else if (data.comment) {
          setComments((prev) => [data.comment, ...prev])
        }
        setBackendLive(true)
        setForm((prev) => ({ ...prev, name: '', message: '', website: '' }))
        showToast(
          data.telegramNotified
            ? 'Signed! Sum Panha got a Telegram ping.'
            : 'Thanks for signing the guestbook!',
        )
        return
      }

      if (response.status === 400 || response.status === 429) {
        setErrorText(data?.error || 'Could not post comment right now.')
        return
      }

      throw new Error('Backend error')
    } catch {
      // Graceful offline fallback so static previews still work smoothly
      const entry = {
        id: `comment-${Date.now()}`,
        name: cleanName.slice(0, 40),
        message: cleanMessage.slice(0, 360),
        theme: form.theme,
        isAuthor: false,
        createdAt: new Date().toISOString(),
      }
      setComments((prev) => [entry, ...prev])
      setForm((prev) => ({ ...prev, name: '', message: '', website: '' }))
      showToast('Signed locally (backend offline).')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Reveal as="section" className="fb-card fb-card-pad guestbook-card">
      <div className="card-head-row">
        <div>
          <h2 className="fb-section-title">
            <MessageSquarePlus size={19} className="title-icon" aria-hidden="true" />
            Guestbook
          </h2>
          <p className="meta-text">
            {backendLive
              ? 'Leave a quick hello — shared live with visitors & pings my Telegram.'
              : 'Leave a quick hello — shared via the portfolio API when online.'}
          </p>
        </div>
        <span className="chip guestbook-count-chip">
          {backendLive && <span className="guestbook-live-dot" aria-hidden="true" />}
          {comments.length} {comments.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      {errorText && (
        <div className="messenger-alert messenger-alert-error guestbook-alert" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{errorText}</span>
        </div>
      )}

      <form className="guestbook-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={(event) => setForm((prev) => ({ ...prev, website: event.target.value }))}
          className="messenger-hp-field"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="guestbook-form-row">
          <label className="guestbook-field guestbook-field-name">
            <span className="guestbook-label">Your name</span>
            <input
              className="fb-input"
              type="text"
              value={form.name}
              maxLength={40}
              placeholder="e.g. Dara"
              disabled={submitting}
              onChange={(event) => {
                if (errorText) setErrorText('')
                setForm((prev) => ({ ...prev, name: event.target.value }))
              }}
            />
          </label>
          <fieldset className="guestbook-theme-field">
            <legend className="guestbook-label">Avatar color</legend>
            <div className="guestbook-swatches">
              {AVATAR_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  disabled={submitting}
                  className={`guestbook-swatch gb-avatar-${theme.id} ${
                    form.theme === theme.id ? 'is-selected' : ''
                  }`}
                  onClick={() => setForm((prev) => ({ ...prev, theme: theme.id }))}
                  aria-label={`${theme.label} avatar color`}
                  aria-pressed={form.theme === theme.id}
                  title={theme.label}
                />
              ))}
            </div>
          </fieldset>
        </div>

        <label className="guestbook-field">
          <span className="guestbook-label">Message</span>
          <textarea
            className="fb-input guestbook-textarea"
            rows={3}
            value={form.message}
            maxLength={360}
            disabled={submitting}
            placeholder="Say hi, share feedback, or suggest a project idea…"
            onChange={(event) => {
              if (errorText) setErrorText('')
              setForm((prev) => ({ ...prev, message: event.target.value }))
            }}
          />
        </label>

        <div className="guestbook-form-footer">
          <span className="meta-text">{form.message.length}/360</span>
          <button type="submit" className="btn btn-primary btn-sm" disabled={!canSubmit}>
            {submitting ? (
              <>
                <Loader2 size={14} className="spin" aria-hidden="true" />
                Signing…
              </>
            ) : (
              <>
                <Send size={14} aria-hidden="true" />
                Sign guestbook
              </>
            )}
          </button>
        </div>
      </form>

      <ul className="guestbook-list">
        {comments.map((entry) => (
          <li key={entry.id} className="guestbook-entry">
            <span
              className={`guestbook-avatar gb-avatar-${entry.theme || 'cobalt'}`}
              aria-hidden="true"
            >
              {getInitials(entry.name)}
            </span>
            <div className="guestbook-entry-body">
              <div className="guestbook-entry-head">
                <span className="guestbook-entry-name">{entry.name}</span>
                {entry.isAuthor && <span className="chip chip-blue guestbook-author-chip">Author</span>}
                <span className="meta-text">{formatTimestamp(entry.createdAt)}</span>
              </div>
              <p className="guestbook-entry-message">{entry.message}</p>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
