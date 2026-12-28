// Simple zero-dependency in-memory rate limiter for API protection
export function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 60, message } = {}) {
  const hits = new Map()

  const cleanup = setInterval(() => {
    const now = Date.now()
    for (const [key, entry] of hits.entries()) {
      if (now > entry.resetAt) hits.delete(key)
    }
  }, windowMs)
  if (cleanup.unref) cleanup.unref()

  return (req, res, next) => {
    const ip =
      (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
      req.socket?.remoteAddress ||
      'unknown'
    const key = `${req.user?.id || ip}:${req.baseUrl}`
    const now = Date.now()
    const current = hits.get(key)

    if (!current || now > current.resetAt) {
      hits.set(key, { count: 1, resetAt: now + windowMs })
      return next()
    }

    if (current.count >= max) {
      const retryAfterSec = Math.ceil((current.resetAt - now) / 1000)
      res.set('Retry-After', String(retryAfterSec))
      return res.status(429).json({
        message: message || `Too many requests. Please wait ${retryAfterSec}s and try again.`,
      })
    }

    current.count += 1
    return next()
  }
}
