import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import {
  createGeneration,
  listGenerations,
  updateGeneration,
  getGenerationStats,
  deleteGeneration,
} from '../services/store.js'

const router = express.Router()

router.use(requireAuth)

router.get('/stats', async (req, res) => {
  try {
    const stats = await getGenerationStats(req.user.id)
    return res.json(stats)
  } catch (err) {
    console.error('[History] Stats error:', err)
    return res.status(500).json({ message: 'Failed to load dashboard stats.' })
  }
})

router.get('/', async (req, res) => {
  try {
    const { type, status, search, limit } = req.query
    const items = await listGenerations(req.user.id, { type, status, search, limit })
    return res.json({ items })
  } catch (err) {
    console.error('[History] List error:', err)
    return res.status(500).json({ message: 'Failed to load history.' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { title, notes = '', status = 'idea', scheduledDate = '' } = req.body || {}
    if (!title?.trim()) {
      return res.status(400).json({ message: 'Please enter an idea title.' })
    }
    const created = await createGeneration({
      userId: req.user.id,
      type: 'idea',
      status,
      scheduledDate,
      title: title.trim().slice(0, 90),
      prompt: title.trim(),
      inputs: { notes: notes.trim() },
      output: notes.trim() || title.trim(),
      mode: 'manual',
    })
    return res.status(201).json({ item: created })
  } catch (err) {
    console.error('[History] Create idea error:', err)
    return res.status(500).json({ message: 'Failed to create idea.' })
  }
})

router.patch('/:id', async (req, res) => {
  try {
    const updated = await updateGeneration(req.user.id, req.params.id, req.body || {})
    if (!updated) {
      return res.status(404).json({ message: 'Item not found.' })
    }
    return res.json({ item: updated })
  } catch (err) {
    console.error('[History] Update error:', err)
    return res.status(500).json({ message: 'Failed to update item.' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const removed = await deleteGeneration(req.user.id, req.params.id)
    if (!removed) {
      return res.status(404).json({ message: 'Generation not found.' })
    }
    return res.json({ message: 'Deleted successfully.' })
  } catch (err) {
    console.error('[History] Delete error:', err)
    return res.status(500).json({ message: 'Failed to delete item.' })
  }
})

export default router
