import dns from 'node:dns'
import net from 'node:net'

dns.setDefaultResultOrder('ipv4first')
if (typeof net.setDefaultAutoSelectFamilyAttemptTimeout === 'function') {
  net.setDefaultAutoSelectFamilyAttemptTimeout(5000)
}

const TELEGRAM_API_BASE = 'https://api.telegram.org'

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function formatTimestamp() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Phnom_Penh',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date())
  } catch {
    return new Date().toISOString()
  }
}

export function getTelegramConfig() {
  const botToken = (process.env.TELEGRAM_BOT_TOKEN || '').trim()
  const chatId = (process.env.TELEGRAM_CHAT_ID || '').trim()
  const username = (
    process.env.TELEGRAM_USERNAME ||
    process.env.VITE_TELEGRAM_USERNAME ||
    ''
  )
    .trim()
    .replace(/^@+/, '')

  return {
    botToken,
    chatId,
    username,
    configured: Boolean(botToken && chatId),
  }
}

export async function sendTelegramHtml(htmlText) {
  const { botToken, chatId, configured } = getTelegramConfig()
  if (!configured) {
    return { sent: false, reason: 'NOT_CONFIGURED' }
  }

  const endpoint = `${TELEGRAM_API_BASE}/bot${botToken}/sendMessage`
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      chat_id: chatId,
      text: htmlText,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  })

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok || !data?.ok) {
    const detail = data?.description || `HTTP ${response.status}`
    throw new Error(`Telegram API error: ${detail}`)
  }

  return {
    sent: true,
    messageId: data.result?.message_id ?? null,
  }
}

export async function sendContactTelegramNotification({ name, email, message }) {
  const text = [
    '<b>New Portfolio Message</b>',
    '',
    `<b>From:</b> ${escapeHtml(name)}`,
    `<b>Email:</b> ${escapeHtml(email)}`,
    '',
    '<b>Message:</b>',
    escapeHtml(message),
    '',
    `<i>Sent via panha.dev · ${escapeHtml(formatTimestamp())} (ICT)</i>`,
  ].join('\n')

  return sendTelegramHtml(text)
}

export async function sendGuestbookTelegramNotification({ name, message }) {
  const text = [
    '<b>New Guestbook Entry</b>',
    '',
    `<b>Name:</b> ${escapeHtml(name)}`,
    '<b>Comment:</b>',
    escapeHtml(message),
    '',
    `<i>Signed on panha.dev · ${escapeHtml(formatTimestamp())} (ICT)</i>`,
  ].join('\n')

  return sendTelegramHtml(text)
}
