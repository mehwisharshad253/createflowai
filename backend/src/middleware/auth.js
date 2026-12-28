import crypto from 'node:crypto'
import jwt from 'jsonwebtoken'
import { findUserById } from '../services/store.js'

const DEV_EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex')
let warnedMissingSecret = false

function getJwtSecret() {
  const configured = process.env.JWT_SECRET?.trim()
  if (configured) return configured
  if (!warnedMissingSecret) {
    warnedMissingSecret = true
    console.warn(
      '[Auth] JWT_SECRET not set — using ephemeral secret. Set JWT_SECRET in .env for persistent sessions.'
    )
  }
  return DEV_EPHEMERAL_SECRET
}

export function signToken(userId) {
  return jwt.sign({ sub: userId }, getJwtSecret(), { expiresIn: '7d' })
}

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7) : null

    if (!token) {
      return res.status(401).json({ message: 'Authentication required. Please log in.' })
    }

    const decoded = jwt.verify(token, getJwtSecret())
    const user = await findUserById(decoded.sub)

    if (!user) {
      return res.status(401).json({ message: 'Session expired. Please log in again.' })
    }

    req.user = user
    next()
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token.' })
  }
}
