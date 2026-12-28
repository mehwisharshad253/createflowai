import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import bcrypt from 'bcryptjs'
import { isMongoConnected } from '../config/db.js'
import User, { formatUsage, getCurrentPeriod } from '../models/User.js'
import Generation from '../models/Generation.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.resolve(__dirname, '../../data')
const STORE_FILE = path.join(DATA_DIR, 'store.json')

const DEMO_EMAIL = 'mehwish@creatorflow.ai'
const DEMO_PASSWORD = 'password123'

function ensureStoreFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
  if (!fs.existsSync(STORE_FILE)) {
    fs.writeFileSync(STORE_FILE, JSON.stringify({ users: [], generations: [] }, null, 2))
  }
}

function readLocalStore() {
  ensureStoreFile()
  try {
    return JSON.parse(fs.readFileSync(STORE_FILE, 'utf-8'))
  } catch {
    return { users: [], generations: [] }
  }
}

function writeLocalStore(data) {
  ensureStoreFile()
  fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2))
}

function normalizeGeneration(record) {
  return {
    ...record,
    status: record.status || 'draft',
    scheduledDate: record.scheduledDate || '',
    sections: record.sections || null,
  }
}

function sampleGenerationsForUser(userId) {
  const now = Date.now()
  return [
    {
      userId,
      type: 'caption',
      status: 'ready',
      title: 'Social Media Caption',
      prompt: 'Morning productivity routine for content creators',
      inputs: { platform: 'Instagram', tone: 'Inspiring', includeHashtags: true },
      output:
        "Option 1:\nSmall habits build big audiences. My 5AM creator reset starts with coffee, zero scrolling, and 90 minutes of deep writing before the world wakes up. ✨\n\nWhat's the first thing you do to get in the zone? Drop it below! 👇\n\nOption 2:\nConsistency beats perfection every single time. Show up for your ideas today—your future audience is waiting.\n\n#ContentCreator #CreatorEconomy #MorningRoutine #CreatorFlowAI #BuildInPublic #ProductivityTips",
      mode: 'demo',
      createdAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      userId,
      type: 'script',
      status: 'draft',
      title: 'Video Script',
      prompt: '3 AI tools that save creators 10 hours a week',
      inputs: { platform: 'YouTube Shorts', duration: '60 seconds', tone: 'Energetic' },
      output:
        "[0:00 - 0:04] HOOK\n\"If you're still spending 10 hours a week writing content from scratch, stop everything and watch this.\"\n\n[0:04 - 0:20] POINT 1 — Smart Ideation\nTurn one rough thought into 10 scroll-stopping content angles in under 30 seconds.\n\n[0:20 - 0:38] POINT 2 — Script Drafting\nUse structured prompts with a hook, 3 fast value beats, and a clean call to action.\n\n[0:38 - 0:52] POINT 3 — Instant Repurposing\nWrite one great post, then spin it into an X thread, LinkedIn post, and Reel caption automatically.\n\n[0:52 - 1:00] CTA\n\"Save this for your next batching session and follow for more creator workflows!\"",
      mode: 'demo',
      createdAt: new Date(now - 5 * 60 * 60 * 1000).toISOString(),
    },
    {
      userId,
      type: 'content',
      status: 'posted',
      title: 'AI Growth Thread Ideas',
      prompt: 'How solo creators scale with AI workflows',
      inputs: { contentType: 'Blog Outline', tone: 'Educational', audience: 'Solo Creators' },
      output:
        "Title: The Solo Creator's AI Operating System\n\n1. The Content Bottleneck\nWhy most creators burn out after 30 days of daily posting.\n\n2. Building Your Prompt Vault\nReusable templates for hooks, outlines, scripts, and captions.\n\n3. The 1-to-5 Repurposing Rule\nStart with one pillar video or newsletter and distribute across five channels.\n\n4. Quality Over Volume\nKeep your human voice, personal stories, and final edit—let AI handle the blank page.",
      mode: 'demo',
      createdAt: new Date(now - 26 * 60 * 60 * 1000).toISOString(),
    },
  ]
}

export async function ensureDemoUser() {
  const existing = await findUserByEmail(DEMO_EMAIL)
  if (existing) return existing

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10)
  const demoUser = await createUser({
    name: 'Mehwish',
    email: DEMO_EMAIL,
    passwordHash,
    plan: 'Free Plan',
  })

  for (const item of sampleGenerationsForUser(demoUser.id)) {
    await createGeneration(item)
  }

  console.log(`[Auth] Seeded demo account: ${DEMO_EMAIL} / ${DEMO_PASSWORD}`)
  return demoUser
}

export async function findUserByEmail(email) {
  const normalized = email.toLowerCase().trim()
  if (isMongoConnected()) {
    const doc = await User.findOne({ email: normalized })
    return doc ? { ...doc.toSafeJSON(), passwordHash: doc.passwordHash } : null
  }
  const store = readLocalStore()
  const user = store.users.find((u) => u.email === normalized)
  return user
    ? {
        ...user,
        brandVoice: user.brandVoice || {},
        usage: formatUsage(user.usage, user.plan),
      }
    : null
}

export async function findUserById(id) {
  if (isMongoConnected()) {
    try {
      const doc = await User.findById(id)
      return doc ? doc.toSafeJSON() : null
    } catch {
      return null
    }
  }
  const store = readLocalStore()
  const user = store.users.find((u) => u.id === id)
  if (!user) return null
  const { passwordHash: _, ...safe } = user
  return {
    ...safe,
    brandVoice: safe.brandVoice || {},
    usage: formatUsage(safe.usage, safe.plan),
  }
}

export async function createUser({ name, email, passwordHash, plan = 'Free Plan' }) {
  const normalized = email.toLowerCase().trim()
  if (isMongoConnected()) {
    const doc = await User.create({
      name: name.trim(),
      email: normalized,
      passwordHash,
      plan,
      usage: { period: getCurrentPeriod(), count: 0 },
    })
    return doc.toSafeJSON()
  }
  const store = readLocalStore()
  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalized,
    passwordHash,
    plan,
    brandVoice: {},
    usage: { period: getCurrentPeriod(), count: 0 },
    createdAt: new Date().toISOString(),
  }
  store.users.push(user)
  writeLocalStore(store)
  const { passwordHash: _, ...safe } = user
  return { ...safe, usage: formatUsage(safe.usage, safe.plan) }
}

export async function incrementUserUsage(userId) {
  const period = getCurrentPeriod()

  if (isMongoConnected()) {
    const doc = await User.findById(userId)
    if (!doc) return null
    const currentCount = doc.usage?.period === period ? Number(doc.usage.count || 0) : 0
    doc.usage = { period, count: currentCount + 1 }
    await doc.save()
    return formatUsage(doc.usage, doc.plan)
  }

  const store = readLocalStore()
  const user = store.users.find((u) => u.id === userId)
  if (!user) return null
  const currentCount = user.usage?.period === period ? Number(user.usage.count || 0) : 0
  user.usage = { period, count: currentCount + 1 }
  writeLocalStore(store)
  return formatUsage(user.usage, user.plan)
}

export async function updateUserPassword(userId, passwordHash) {
  if (isMongoConnected()) {
    const doc = await User.findByIdAndUpdate(userId, { $set: { passwordHash } }, { new: true })
    return Boolean(doc)
  }
  const store = readLocalStore()
  const user = store.users.find((u) => u.id === userId)
  if (!user) return false
  user.passwordHash = passwordHash
  writeLocalStore(store)
  return true
}

export async function updateUserBrandVoice(userId, brandVoice) {
  const allowedLanguages = ['English', 'Roman Urdu', 'Urdu', 'English + Roman Urdu']
  const clean = {
    brandName: String(brandVoice.brandName || '').trim().slice(0, 80),
    niche: String(brandVoice.niche || '').trim().slice(0, 120),
    language: allowedLanguages.includes(brandVoice.language) ? brandVoice.language : 'English',
    tone: String(brandVoice.tone || 'Friendly & Confident').trim().slice(0, 100),
    targetAudience: String(brandVoice.targetAudience || '').trim().slice(0, 160),
    ctaStyle: String(brandVoice.ctaStyle || '').trim().slice(0, 160),
    avoidWords: String(brandVoice.avoidWords || '').trim().slice(0, 200),
    sampleStyle: String(brandVoice.sampleStyle || '').trim().slice(0, 600),
  }

  if (isMongoConnected()) {
    const doc = await User.findByIdAndUpdate(
      userId,
      { $set: { brandVoice: clean } },
      { new: true }
    )
    return doc ? doc.toSafeJSON().brandVoice : null
  }

  const store = readLocalStore()
  const user = store.users.find((u) => u.id === userId)
  if (!user) return null
  user.brandVoice = clean
  writeLocalStore(store)
  return clean
}

export async function createGeneration({
  userId,
  type,
  status = 'draft',
  scheduledDate = '',
  title,
  prompt,
  inputs = {},
  output,
  sections = null,
  mode = 'demo',
  createdAt,
}) {
  if (isMongoConnected()) {
    const payload = { userId, type, status, scheduledDate, title, prompt, inputs, output, sections, mode }
    if (createdAt) payload.createdAt = new Date(createdAt)
    const doc = await Generation.create(payload)
    return doc.toSafeJSON()
  }
  const store = readLocalStore()
  const record = {
    id: crypto.randomUUID(),
    userId,
    type,
    status,
    scheduledDate,
    title,
    prompt,
    inputs,
    output,
    sections,
    mode,
    createdAt: createdAt || new Date().toISOString(),
  }
  store.generations.unshift(record)
  writeLocalStore(store)
  return record
}

export async function listGenerations(userId, { type, status, search, limit } = {}) {
  if (isMongoConnected()) {
    const query = { userId }
    if (type && type !== 'all') query.type = type
    if (status && status !== 'all') query.status = status
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
      query.$or = [{ title: regex }, { prompt: regex }, { output: regex }]
    }
    let cursor = Generation.find(query).sort({ createdAt: -1 })
    if (limit) cursor = cursor.limit(Number(limit))
    const docs = await cursor.exec()
    return docs.map((d) => d.toSafeJSON())
  }

  const store = readLocalStore()
  let items = store.generations
    .filter((g) => g.userId === userId)
    .map(normalizeGeneration)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  if (type && type !== 'all') items = items.filter((g) => g.type === type)
  if (status && status !== 'all') items = items.filter((g) => g.status === status)
  if (search) {
    const q = search.toLowerCase()
    items = items.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.prompt.toLowerCase().includes(q) ||
        g.output.toLowerCase().includes(q)
    )
  }
  if (limit) items = items.slice(0, Number(limit))
  return items
}

export async function updateGeneration(userId, id, updates = {}) {
  const allowedStatuses = ['idea', 'draft', 'ready', 'posted']
  const patch = {}
  if (updates.status !== undefined && allowedStatuses.includes(updates.status)) {
    patch.status = updates.status
  }
  if (updates.scheduledDate !== undefined) {
    patch.scheduledDate = String(updates.scheduledDate || '').slice(0, 20)
  }
  if (updates.title !== undefined && String(updates.title).trim()) {
    patch.title = String(updates.title).trim().slice(0, 90)
  }
  if (updates.output !== undefined) {
    patch.output = String(updates.output)
  }

  if (isMongoConnected()) {
    try {
      const doc = await Generation.findOneAndUpdate(
        { _id: id, userId },
        { $set: patch },
        { new: true }
      )
      return doc ? doc.toSafeJSON() : null
    } catch {
      return null
    }
  }

  const store = readLocalStore()
  const item = store.generations.find((g) => g.id === id && g.userId === userId)
  if (!item) return null
  Object.assign(item, patch)
  writeLocalStore(store)
  return normalizeGeneration(item)
}

export async function getGenerationStats(userId) {
  const items = await listGenerations(userId)
  const counts = {
    total: items.length,
    content: 0,
    script: 0,
    caption: 0,
    repurpose: 0,
    campaign: 0,
    idea: 0,
  }
  const pipeline = { idea: 0, draft: 0, ready: 0, posted: 0 }

  // Estimated minutes saved per asset type vs writing from scratch
  const minutesByType = {
    campaign: 90,
    content: 40,
    script: 45,
    caption: 15,
    repurpose: 35,
    idea: 5,
  }
  let timeSavedMinutes = 0
  let totalWords = 0
  const activeDates = new Set()

  // Build 7-day activity buckets (oldest -> newest)
  const dailyMap = new Map()
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    dailyMap.set(key, {
      date: key,
      label: dayLabels[d.getDay()],
      count: 0,
    })
  }

  for (const item of items) {
    if (item.type in counts) counts[item.type] += 1
    if (item.status in pipeline) pipeline[item.status] += 1
    timeSavedMinutes += minutesByType[item.type] || 15
    totalWords += String(item.output || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length

    const dateKey = new Date(item.createdAt).toISOString().slice(0, 10)
    activeDates.add(dateKey)
    if (dailyMap.has(dateKey)) {
      dailyMap.get(dateKey).count += 1
    }
  }

  // Consecutive creation streak (ending today or yesterday)
  let streak = 0
  const cursor = new Date()
  cursor.setHours(0, 0, 0, 0)
  if (!activeDates.has(cursor.toISOString().slice(0, 10))) {
    cursor.setDate(cursor.getDate() - 1)
  }
  while (activeDates.has(cursor.toISOString().slice(0, 10))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  const brandVoiceUsed = items.filter((i) => i.inputs?.usedBrandVoice).length

  return {
    counts,
    pipeline,
    dailyActivity: Array.from(dailyMap.values()),
    insights: {
      timeSavedMinutes,
      totalWords,
      streak,
      brandVoiceUsed,
      scheduledCount: items.filter((i) => Boolean(i.scheduledDate)).length,
    },
    recent: items.slice(0, 6),
  }
}

export async function deleteGeneration(userId, id) {
  if (isMongoConnected()) {
    try {
      const deleted = await Generation.findOneAndDelete({ _id: id, userId })
      return Boolean(deleted)
    } catch {
      return false
    }
  }
  const store = readLocalStore()
  const idx = store.generations.findIndex((g) => g.id === id && g.userId === userId)
  if (idx === -1) return false
  store.generations.splice(idx, 1)
  writeLocalStore(store)
  return true
}

export const DEMO_CREDENTIALS = { email: DEMO_EMAIL, password: DEMO_PASSWORD }
