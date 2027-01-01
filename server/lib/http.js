const MAX_BODY_BYTES = 16 * 1024
const rateLimitBuckets = new Map()

export function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim()
  }
  const realIp = req.headers?.['x-real-ip']
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

export function setApiHeaders(res, methods = 'GET, POST, OPTIONS') {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', methods)
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
}

export function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode
  res.end(JSON.stringify(payload))
}

export async function readJsonBody(req) {
  // Vercel / Express may pre-parse req.body
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      if (!req.body.trim()) return {}
      try {
        return JSON.parse(req.body)
      } catch {
        throw new Error('INVALID_JSON')
      }
    }
    if (typeof req.body === 'object') {
      return req.body
    }
  }

  return new Promise((resolve, reject) => {
    const chunks = []
    let totalBytes = 0

    req.on('data', (chunk) => {
      totalBytes += chunk.length
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })

    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim()
      if (!raw) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(raw))
      } catch {
        reject(new Error('INVALID_JSON'))
      }
    })

    req.on('error', () => reject(new Error('BODY_READ_ERROR')))
  })
}

/**
 * Lightweight in-memory sliding-window rate limiter per IP + route bucket.
 */
export function checkRateLimit(bucketKey, maxRequests, windowMs) {
  const now = Date.now()
  const windowStart = now - windowMs
  const timestamps = (rateLimitBuckets.get(bucketKey) || []).filter((ts) => ts > windowStart)

  if (timestamps.length >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((timestamps[0] + windowMs - now) / 1000))
    rateLimitBuckets.set(bucketKey, timestamps)
    return { allowed: false, retryAfterSec }
  }

  timestamps.push(now)
  rateLimitBuckets.set(bucketKey, timestamps)

  // Periodically prune stale buckets to keep memory tiny
  if (rateLimitBuckets.size > 500) {
    for (const [key, list] of rateLimitBuckets.entries()) {
      if (list.every((ts) => ts <= windowStart)) {
        rateLimitBuckets.delete(key)
      }
    }
  }

  return { allowed: true, retryAfterSec: 0 }
}
