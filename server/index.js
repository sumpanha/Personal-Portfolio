import http from 'node:http'
import { loadLocalEnv } from './lib/env.js'
import { handleComments, handleContact, handleHealth } from './lib/handlers.js'
import { sendJson, setApiHeaders } from './lib/http.js'
import { getStorageMode } from './lib/store.js'
import { getTelegramConfig } from './lib/telegram.js'

loadLocalEnv()

const PORT = Number(process.env.API_PORT || process.env.PORT || 3001)
const HOST = process.env.API_HOST || '127.0.0.1'

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)
  const pathname = url.pathname.replace(/\/+$/, '') || '/'

  try {
    if (pathname === '/api/health') {
      await handleHealth(req, res)
      return
    }
    if (pathname === '/api/contact') {
      await handleContact(req, res)
      return
    }
    if (pathname === '/api/comments') {
      await handleComments(req, res)
      return
    }

    setApiHeaders(res, 'GET, POST, OPTIONS')
    sendJson(res, 404, { ok: false, error: 'Route not found' })
  } catch (error) {
    console.error('Unhandled API server error:', error)
    if (!res.headersSent) {
      setApiHeaders(res, 'GET, POST, OPTIONS')
      sendJson(res, 500, { ok: false, error: 'Internal server error' })
    }
  }
})

server.listen(PORT, HOST, () => {
  const telegram = getTelegramConfig()
  const storage = getStorageMode()
  console.log(`\n  Portfolio API ready at http://${HOST}:${PORT}`)
  console.log(
    `  Telegram alerts : ${telegram.configured ? 'CONNECTED' : 'NOT CONFIGURED (set TELEGRAM_BOT_TOKEN & TELEGRAM_CHAT_ID in .env.local)'}`,
  )
  console.log(`  Guestbook store : ${storage === 'redis' ? 'Upstash / Vercel KV Redis' : 'Local JSON (server/data/comments.json)'}\n`)
})
