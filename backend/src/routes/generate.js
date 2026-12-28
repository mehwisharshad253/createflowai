import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import { generateWithAI } from '../services/gemini.js'
import { createGeneration, incrementUserUsage } from '../services/store.js'

const router = express.Router()

router.use(requireAuth)

function checkQuota(req, res, next) {
  const usage = req.user.usage
  if (usage && usage.remaining <= 0) {
    return res.status(403).json({
      message: `Monthly limit reached (${usage.count}/${usage.limit} generations used on ${req.user.plan}). Upgrade to Pro Plan for more credits.`,
      code: 'QUOTA_EXCEEDED',
      usage,
    })
  }
  return next()
}

router.use(checkQuota)

function getVoiceIfEnabled(req, useBrandVoice) {
  if (useBrandVoice === false) return null
  const bv = req.user.brandVoice
  if (!bv) return null
  const hasContent = Object.values(bv).some((v) => String(v || '').trim())
  return hasContent ? bv : null
}

router.post('/content', async (req, res) => {
  try {
    const {
      topic,
      contentType = 'Blog Post',
      tone = 'Professional',
      audience = 'Content Creators',
      length = 'Medium',
      useBrandVoice = true,
    } = req.body || {}

    if (!topic?.trim()) {
      return res.status(400).json({ message: 'Please enter a topic to generate content.' })
    }

    const inputs = { topic: topic.trim(), contentType, tone, audience: audience.trim(), length }
    const voice = getVoiceIfEnabled(req, useBrandVoice)
    const result = await generateWithAI('content', inputs, voice)
    const saved = await createGeneration({
      userId: req.user.id,
      type: 'content',
      status: 'draft',
      title: `${contentType}: ${inputs.topic}`.slice(0, 72),
      prompt: inputs.topic,
      inputs: { ...inputs, usedBrandVoice: Boolean(voice) },
      output: result.output,
      mode: result.mode,
    })
    const usage = await incrementUserUsage(req.user.id)

    return res.json({ item: saved, usage })
  } catch (err) {
    console.error('[Generate] Content error:', err)
    return res.status(500).json({ message: err.message || 'Failed to generate content.' })
  }
})

router.post('/script', async (req, res) => {
  try {
    const {
      topic,
      platform = 'YouTube Shorts',
      duration = '60 seconds',
      tone = 'Energetic',
      hookStyle = 'Curiosity',
      useBrandVoice = true,
    } = req.body || {}

    if (!topic?.trim()) {
      return res.status(400).json({ message: 'Please enter a video topic.' })
    }

    const inputs = { topic: topic.trim(), platform, duration, tone, hookStyle }
    const voice = getVoiceIfEnabled(req, useBrandVoice)
    const result = await generateWithAI('script', inputs, voice)
    const saved = await createGeneration({
      userId: req.user.id,
      type: 'script',
      status: 'draft',
      title: `Script: ${inputs.topic}`.slice(0, 72),
      prompt: inputs.topic,
      inputs: { ...inputs, usedBrandVoice: Boolean(voice) },
      output: result.output,
      mode: result.mode,
    })
    const usage = await incrementUserUsage(req.user.id)

    return res.json({ item: saved, usage })
  } catch (err) {
    console.error('[Generate] Script error:', err)
    return res.status(500).json({ message: err.message || 'Failed to generate script.' })
  }
})

router.post('/caption', async (req, res) => {
  try {
    const {
      topic,
      platform = 'Instagram',
      tone = 'Catchy',
      includeHashtags = true,
      includeEmojis = true,
      useBrandVoice = true,
    } = req.body || {}

    if (!topic?.trim()) {
      return res.status(400).json({ message: 'Please describe your post.' })
    }

    const inputs = {
      topic: topic.trim(),
      platform,
      tone,
      includeHashtags: Boolean(includeHashtags),
      includeEmojis: Boolean(includeEmojis),
    }
    const voice = getVoiceIfEnabled(req, useBrandVoice)
    const result = await generateWithAI('caption', inputs, voice)
    const saved = await createGeneration({
      userId: req.user.id,
      type: 'caption',
      status: 'draft',
      title: `${platform} Caption: ${inputs.topic}`.slice(0, 72),
      prompt: inputs.topic,
      inputs: { ...inputs, usedBrandVoice: Boolean(voice) },
      output: result.output,
      mode: result.mode,
    })
    const usage = await incrementUserUsage(req.user.id)

    return res.json({ item: saved, usage })
  } catch (err) {
    console.error('[Generate] Caption error:', err)
    return res.status(500).json({ message: err.message || 'Failed to generate caption.' })
  }
})

router.post('/repurpose', async (req, res) => {
  try {
    const {
      sourceText,
      formats = ['X Thread', 'LinkedIn Post', 'Instagram Caption'],
      tone = 'Engaging',
      useBrandVoice = true,
    } = req.body || {}

    if (!sourceText?.trim()) {
      return res.status(400).json({ message: 'Please paste source content to repurpose.' })
    }
    if (!Array.isArray(formats) || formats.length === 0) {
      return res.status(400).json({ message: 'Select at least one target format.' })
    }

    const inputs = { sourceText: sourceText.trim(), formats, tone }
    const voice = getVoiceIfEnabled(req, useBrandVoice)
    const result = await generateWithAI('repurpose', inputs, voice)
    const saved = await createGeneration({
      userId: req.user.id,
      type: 'repurpose',
      status: 'draft',
      title: `Repurposed (${formats.length} formats)`.slice(0, 72),
      prompt: inputs.sourceText.slice(0, 140),
      inputs: { ...inputs, usedBrandVoice: Boolean(voice) },
      output: result.output,
      mode: result.mode,
    })
    const usage = await incrementUserUsage(req.user.id)

    return res.json({ item: saved, usage })
  } catch (err) {
    console.error('[Generate] Repurpose error:', err)
    return res.status(500).json({ message: err.message || 'Failed to repurpose content.' })
  }
})

router.post('/campaign', async (req, res) => {
  try {
    const {
      topic,
      goal = 'Grow Audience',
      packType = 'Creator Launch Pack',
      useBrandVoice = true,
    } = req.body || {}

    if (!topic?.trim()) {
      return res
        .status(400)
        .json({ message: 'Please enter a topic or product for the Campaign Kit.' })
    }

    const inputs = { topic: topic.trim(), goal, packType }
    const voice = getVoiceIfEnabled(req, useBrandVoice)
    const result = await generateWithAI('campaign', inputs, voice)
    const saved = await createGeneration({
      userId: req.user.id,
      type: 'campaign',
      status: 'ready',
      title: `Campaign Kit: ${inputs.topic}`.slice(0, 72),
      prompt: inputs.topic,
      inputs: { ...inputs, usedBrandVoice: Boolean(voice) },
      output: result.output,
      sections: result.sections,
      mode: result.mode,
    })
    const usage = await incrementUserUsage(req.user.id)

    return res.json({ item: saved, usage })
  } catch (err) {
    console.error('[Generate] Campaign error:', err)
    return res.status(500).json({ message: err.message || 'Failed to generate Campaign Kit.' })
  }
})

export default router
