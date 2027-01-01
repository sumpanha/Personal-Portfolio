import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

let loaded = false

function parseEnvLine(line) {
  const trimmed = line.trim()
  if (!trimmed || trimmed.startsWith('#')) return null
  const eqIndex = trimmed.indexOf('=')
  if (eqIndex <= 0) return null

  const key = trimmed.slice(0, eqIndex).trim()
  let value = trimmed.slice(eqIndex + 1).trim()
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1)
  }
  return [key, value]
}

/**
 * Loads local .env and .env.local files into process.env without overwriting
 * variables already provided by the host environment (e.g. Vercel / CI).
 */
export function loadLocalEnv(cwd = process.cwd()) {
  if (loaded) return
  loaded = true

  for (const filename of ['.env', '.env.local']) {
    const filePath = path.join(cwd, filename)
    if (!existsSync(filePath)) continue
    try {
      const content = readFileSync(filePath, 'utf8')
      for (const line of content.split(/\r?\n/)) {
        const entry = parseEnvLine(line)
        if (!entry) continue
        const [key, value] = entry
        if (process.env[key] === undefined) {
          process.env[key] = value
        }
      }
    } catch {
      // Ignore unreadable local env files cleanly
    }
  }
}
