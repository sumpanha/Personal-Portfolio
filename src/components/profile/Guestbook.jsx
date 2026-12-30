import { useEffect, useState } from 'react'
import { MessageSquarePlus, Send } from 'lucide-react'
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

function loadStoredComments() {
  try {
    const raw = window.localStorage.getItem(GUESTBOOK_STORAGE_KEY)
    if (!raw) return DEFAULT_COMMENTS
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_COMMENTS
    return parsed.map((entry) => ({
      ...entry,
      theme: AVATAR_THEMES.some((item) => item.id === entry.theme) ? entry.theme : 'cobalt',
    }))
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
  const [form, setForm] = useState({ name: '', message: '', theme: 'cobalt' })

  useEffect(() => {
    try {
      window.localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(comments))
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [comments])

  const canSubmit = form.name.trim().length > 0 && form.message.trim().length > 0

  const handleSubmit = (event) => {
    event.preventDefault()
    const cleanName = form.name.trim()
    const cleanMessage = form.message.trim()
    if (!cleanName || !cleanMessage) return
    const entry = {
      id: `comment-${Date.now()}`,
      name: cleanName.slice(0, 40),
      message: cleanMessage.slice(0, 360),
      theme: form.theme,
      isAuthor: false,
      createdAt: new Date().toISOString(),
    }
    setComments((prev) => [entry, ...prev])
    setForm((prev) => ({ ...prev, name: '', message: '' }))
    showToast('Thanks for signing the guestbook!')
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
            Leave a quick hello — saved locally in your browser for this demo.
          </p>
        </div>
        <span className="chip guestbook-count-chip">{comments.length} entries</span>
      </div>

      <form className="guestbook-form" onSubmit={handleSubmit}>
        <div className="guestbook-form-row">
          <label className="guestbook-field guestbook-field-name">
            <span className="guestbook-label">Your name</span>
            <input
              className="fb-input"
              type="text"
              value={form.name}
              maxLength={40}
              placeholder="e.g. Dara"
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
            />
          </label>
          <fieldset className="guestbook-theme-field">
            <legend className="guestbook-label">Avatar color</legend>
            <div className="guestbook-swatches">
              {AVATAR_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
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
            placeholder="Say hi, share feedback, or suggest a project idea…"
            onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
          />
        </label>

        <div className="guestbook-form-footer">
          <span className="meta-text">{form.message.length}/360</span>
          <button type="submit" className="btn btn-primary btn-sm" disabled={!canSubmit}>
            <Send size={14} aria-hidden="true" />
            Sign guestbook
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
