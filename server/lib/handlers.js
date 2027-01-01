import { loadLocalEnv } from './env.js'
import { checkRateLimit, getClientIp, readJsonBody, sendJson, setApiHeaders } from './http.js'
import { ALLOWED_THEMES, addComment, getStorageMode, listComments } from './store.js'
import {
  getTelegramConfig,
  sendContactTelegramNotification,
  sendGuestbookTelegramNotification,
} from './telegram.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function handleHealth(req, res) {
  loadLocalEnv()
  setApiHeaders(res, 'GET, OPTIONS')
  if (req.method === 'OPTIONS') {
    res.statusCode = 204
    res.end()
    return
  }
  if (req.method !== 'GET') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed' })
    return
  }

  const telegram = getTelegramConfig()
  sendJson(res, 200, {
    ok: true,
    service: 'panha-portfolio-api',
    telegramConfigured: telegram.configured,
    telegramUsername: telegram.username || null,
    telegramUrl: telegram.username ? `https://t.me/${telegram.username}` : null,
    storage: getStorageMode(),
    timestamp: new Date().toISOString(),
  })
}

export async function handleContact(req, res) {
  loadLocalEnv()
  setApiHeaders(res, 'POST, OPTIONS')
  if (req.method === 'OPTIONS') {
    res.statusCode = 204
    res.end()
    return
  }
  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed' })
    return
  }

  const ip = getClientIp(req)
  const limit = checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000)
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSec))
    sendJson(res, 429, {
      ok: false,
      error: `Too many messages sent. Please wait ${limit.retryAfterSec}s before trying again.`,
    })
    return
  }

  let body
  try {
    body = await readJsonBody(req)
  } catch (error) {
    const code = error.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400
    sendJson(res, code, { ok: false, error: 'Invalid request payload.' })
    return
  }

  // Silent honeypot trap for basic bots
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    sendJson(res, 200, { ok: true, deliveredTo: 'telegram' })
    return
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (name.length < 2 || name.length > 80) {
    sendJson(res, 400, { ok: false, error: 'Please enter your name (2–80 characters).' })
    return
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    sendJson(res, 400, { ok: false, error: 'Please enter a valid email address.' })
    return
  }
  if (message.length < 2 || message.length > 1000) {
    sendJson(res, 400, { ok: false, error: 'Please enter a message (2–1000 characters).' })
    return
  }

  const telegram = getTelegramConfig()
  if (!telegram.configured) {
    sendJson(res, 503, {
      ok: false,
      code: 'TELEGRAM_NOT_CONFIGURED',
      error: 'Telegram bot credentials are not configured on the server yet.',
    })
    return
  }

  try {
    await sendContactTelegramNotification({ name, email, message })
    sendJson(res, 200, { ok: true, deliveredTo: 'telegram' })
  } catch (error) {
    console.error('Telegram contact delivery failed:', error.message)
    sendJson(res, 502, {
      ok: false,
      code: 'TELEGRAM_DELIVERY_FAILED',
      error: 'Could not reach Telegram right now. Please try again in a moment.',
    })
  }
}

export async function handleComments(req, res) {
  loadLocalEnv()
  setApiHeaders(res, 'GET, POST, OPTIONS')
  if (req.method === 'OPTIONS') {
    res.statusCode = 204
    res.end()
    return
  }

  if (req.method === 'GET') {
    try {
      const comments = await listComments()
      sendJson(res, 200, {
        ok: true,
        comments,
        storage: getStorageMode(),
      })
    } catch (error) {
      console.error('Failed to read guestbook comments:', error.message)
      sendJson(res, 500, { ok: false, error: 'Could not load guestbook entries.' })
    }
    return
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed' })
    return
  }

  const ip = getClientIp(req)
  const limit = checkRateLimit(`comments:${ip}`, 8, 10 * 60 * 1000)
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSec))
    sendJson(res, 429, {
      ok: false,
      error: `Too many guestbook posts. Please wait ${limit.retryAfterSec}s.`,
    })
    return
  }

  let body
  try {
    body = await readJsonBody(req)
  } catch (error) {
    const code = error.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400
    sendJson(res, code, { ok: false, error: 'Invalid request payload.' })
    return
  }

  // Silent honeypot trap for basic bots
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    const comments = await listComments()
    sendJson(res, 200, { ok: true, comments })
    return
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''
  const theme = typeof body.theme === 'string' && ALLOWED_THEMES.has(body.theme) ? body.theme : 'cobalt'

  if (name.length < 1 || name.length > 40) {
    sendJson(res, 400, { ok: false, error: 'Please enter your name (1–40 characters).' })
    return
  }
  if (message.length < 1 || message.length > 360) {
    sendJson(res, 400, { ok: false, error: 'Please enter a message (1–360 characters).' })
    return
  }

  try {
    const { entry, comments } = await addComment({ name, message, theme })

    // Fire Telegram alert cleanly without blocking/failing the saved comment
    let telegramNotified = false
    if (getTelegramConfig().configured) {
      try {
        const result = await sendGuestbookTelegramNotification({
          name: entry.name,
          message: entry.message,
        })
        telegramNotified = Boolean(result.sent)
      } catch (tgError) {
        console.error('Telegram guestbook alert failed:', tgError.message)
      }
    }

    sendJson(res, 201, {
      ok: true,
      comment: entry,
      comments,
      telegramNotified,
      storage: getStorageMode(),
    })
  } catch (error) {
    console.error('Failed to save guestbook comment:', error.message)
    sendJson(res, 500, { ok: false, error: 'Could not save your guestbook entry.' })
  }
}
