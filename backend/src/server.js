import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { connectDB, isMongoConnected } from './config/db.js'
import { isGeminiConfigured } from './services/gemini.js'
import { ensureDemoUser } from './services/store.js'
import { createRateLimiter } from './middleware/rateLimit.js'
import authRoutes from './routes/auth.js'
import brandVoiceRoutes from './routes/brandVoice.js'
import generateRoutes from './routes/generate.js'
import historyRoutes from './routes/history.js'

const app = express()
const PORT = Number(process.env.PORT) || 5000

const normalizeOrigin = (url = '') => url.trim().replace(/\/+$/, '')
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean)

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  next()
})

app.use(
  cors({
    origin(origin, callback) {
      const normalized = normalizeOrigin(origin)
      if (!origin || allowedOrigins.includes(normalized) || normalized.startsWith('http://localhost:')) {
        return callback(null, true)
      }
      return callback(new Error('Not allowed by CORS'))
    },
    credentials: true,
  })
)

app.use(express.json({ limit: '1mb' }))

// Lazy one-time initialization for serverless environments (Vercel)
let demoSeeded = false
async function ensureReady(req, res, next) {
  try {
    const dbOk = await connectDB()
    if (!demoSeeded && (dbOk || !process.env.VERCEL)) {
      demoSeeded = true
      try {
        await ensureDemoUser()
      } catch (seedErr) {
        demoSeeded = false
        console.warn('[Auth] Demo seed warning:', seedErr.message)
      }
    }
    if (process.env.VERCEL && !dbOk && req.path !== '/api/health' && req.path !== '/') {
      return res.status(503).json({
        message: 'Database is not connected. Verify MONGO_URI in Vercel Environment Variables.',
      })
    }
    return next()
  } catch (err) {
    return next(err)
  }
}

app.use(ensureReady)

const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: 'Too many authentication attempts. Please try again in a few minutes.',
})

const generateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 40,
  message: 'Generation rate limit reached. Please wait a minute before trying again.',
})

app.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'CreatorFlow AI API',
    health: '/api/health',
  })
})

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'CreatorFlow AI API',
    database: isMongoConnected() ? 'mongodb' : process.env.VERCEL ? 'disconnected' : 'local-json',
    ai: isGeminiConfigured() ? 'gemini' : 'demo',
    timestamp: new Date().toISOString(),
  })
})

app.use('/api/auth', authLimiter, authRoutes)
app.use('/api/brand-voice', brandVoiceRoutes)
app.use('/api/generate', generateLimiter, generateRoutes)
app.use('/api/history', historyRoutes)

app.use((_req, res) => {
  res.status(404).json({ message: 'API route not found.' })
})

app.use((err, _req, res, _next) => {
  console.error('[Server] Unhandled error:', err.message)
  res.status(500).json({ message: err.message || 'Internal server error.' })
})

async function start() {
  await connectDB()
  await ensureDemoUser()
  demoSeeded = true
  app.listen(PORT, () => {
    console.log(`[Server] CreatorFlow AI API running at http://localhost:${PORT}`)
    console.log(
      `[AI] Mode: ${
        isGeminiConfigured()
          ? `Gemini API (live — ${process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'})`
          : 'Demo mode (set GEMINI_API_KEY in .env for live Gemini)'
      }`
    )
  })
}

if (!process.env.VERCEL) {
  start()
}

export default app
