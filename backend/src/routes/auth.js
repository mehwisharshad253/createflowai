import express from 'express'
import bcrypt from 'bcryptjs'
import {
  createUser,
  findUserByEmail,
  updateUserPassword,
  DEMO_CREDENTIALS,
} from '../services/store.js'
import { signToken, requireAuth } from '../middleware/auth.js'

const router = express.Router()

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body || {}
    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' })
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' })
    }

    const existing = await findUserByEmail(email)
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await createUser({ name, email, passwordHash })
    const token = signToken(user.id)

    return res.status(201).json({ token, user })
  } catch (err) {
    console.error('[Auth] Register error:', err)
    return res.status(500).json({ message: 'Failed to create account.' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {}
    if (!email?.trim() || !password) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const user = await findUserByEmail(email)
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    const { passwordHash: _, ...safeUser } = user
    const token = signToken(safeUser.id)
    return res.json({ token, user: safeUser })
  } catch (err) {
    console.error('[Auth] Login error:', err)
    return res.status(500).json({ message: 'Failed to log in.' })
  }
})

router.post('/change-password', requireAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body || {}
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new password are required.' })
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters.' })
    }

    const fullUser = await findUserByEmail(req.user.email)
    if (!fullUser) {
      return res.status(404).json({ message: 'Account not found.' })
    }

    const valid = await bcrypt.compare(currentPassword, fullUser.passwordHash)
    if (!valid) {
      return res.status(401).json({ message: 'Current password is incorrect.' })
    }

    const passwordHash = await bcrypt.hash(newPassword, 10)
    await updateUserPassword(req.user.id, passwordHash)
    return res.json({ message: 'Password updated successfully.' })
  } catch (err) {
    console.error('[Auth] Change password error:', err)
    return res.status(500).json({ message: 'Failed to update password.' })
  }
})

router.get('/demo-info', (_req, res) => {
  res.json({ email: DEMO_CREDENTIALS.email, password: DEMO_CREDENTIALS.password })
})

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user })
})

export default router
