import { mkdir, readFile, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

const MAX_STORED_COMMENTS = 100
const REDIS_KEY = 'portfolio:guestbook:v1'

export const ALLOWED_THEMES = new Set(['cobalt', 'sky', 'cyan', 'navy', 'slate'])

export const DEFAULT_COMMENTS = [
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

function getRedisConfig() {
  const url = (
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    ''
  )
    .trim()
    .replace(/\/+$/, '')
  const token = (
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    ''
  ).trim()

  return { url, token, configured: Boolean(url && token) }
}

export function getStorageMode() {
  return getRedisConfig().configured ? 'redis' : 'file'
}

function getLocalFilePath() {
  // On Vercel serverless without Redis, the bundle directory is read-only — use /tmp
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), 'portfolio-guestbook.json')
  }
  return path.join(process.cwd(), 'server', 'data', 'comments.json')
}

function normalizeComments(list) {
  if (!Array.isArray(list) || list.length === 0) return [...DEFAULT_COMMENTS]

  const cleaned = list
    .filter((item) => item && typeof item.name === 'string' && typeof item.message === 'string')
    .map((item) => ({
      id: String(item.id || `comment-${Date.now()}`),
      name: item.name.slice(0, 40),
      message: item.message.slice(0, 360),
      theme: ALLOWED_THEMES.has(item.theme) ? item.theme : 'cobalt',
      isAuthor: Boolean(item.isAuthor),
      createdAt: String(item.createdAt || new Date().toISOString()),
    }))

  const hasSeed = cleaned.some((item) => item.id === DEFAULT_COMMENTS[0].id)
  return hasSeed ? cleaned.slice(0, MAX_STORED_COMMENTS) : [...cleaned, ...DEFAULT_COMMENTS].slice(0, MAX_STORED_COMMENTS)
}

async function redisRequest(commandParts) {
  const { url, token } = getRedisConfig()
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    signal: AbortSignal.timeout(6000),
    body: JSON.stringify(commandParts),
  })
  if (!response.ok) {
    throw new Error(`Redis REST HTTP ${response.status}`)
  }
  const payload = await response.json()
  if (payload.error) {
    throw new Error(payload.error)
  }
  return payload.result
}

async function readFromFile() {
  const filePath = getLocalFilePath()
  try {
    const raw = await readFile(filePath, 'utf8')
    return normalizeComments(JSON.parse(raw))
  } catch {
    return [...DEFAULT_COMMENTS]
  }
}

async function writeToFile(comments) {
  const filePath = getLocalFilePath()
  await mkdir(path.dirname(filePath), { recursive: true })
  await writeFile(filePath, JSON.stringify(comments, null, 2), 'utf8')
}

export async function listComments() {
  if (getRedisConfig().configured) {
    try {
      const raw = await redisRequest(['GET', REDIS_KEY])
      if (!raw) return [...DEFAULT_COMMENTS]
      return normalizeComments(JSON.parse(raw))
    } catch (error) {
      console.error('Guestbook Redis read failed, falling back to file:', error.message)
    }
  }
  return readFromFile()
}

export async function addComment({ name, message, theme }) {
  const entry = {
    id: `comment-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim().slice(0, 40),
    message: message.trim().slice(0, 360),
    theme: ALLOWED_THEMES.has(theme) ? theme : 'cobalt',
    isAuthor: false,
    createdAt: new Date().toISOString(),
  }

  const current = await listComments()
  const pinned = current.filter((item) => item.isAuthor)
  const visitorEntries = current.filter((item) => !item.isAuthor)
  const updated = [entry, ...visitorEntries, ...pinned].slice(0, MAX_STORED_COMMENTS)

  if (getRedisConfig().configured) {
    await redisRequest(['SET', REDIS_KEY, JSON.stringify(updated)])
  } else {
    await writeToFile(updated)
  }

  return { entry, comments: updated }
}
