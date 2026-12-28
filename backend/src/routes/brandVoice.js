import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import { updateUserBrandVoice } from '../services/store.js'

const router = express.Router()

router.use(requireAuth)

router.get('/', (req, res) => {
  res.json({ brandVoice: req.user.brandVoice || {} })
})

router.put('/', async (req, res) => {
  try {
    const saved = await updateUserBrandVoice(req.user.id, req.body || {})
    if (!saved) {
      return res.status(404).json({ message: 'User not found.' })
    }
    return res.json({ brandVoice: saved, message: 'Brand Voice saved!' })
  } catch (err) {
    console.error('[BrandVoice] Save error:', err)
    return res.status(500).json({ message: 'Failed to save Brand Voice.' })
  }
})

export default router
