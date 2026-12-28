import dns from 'node:dns'
import mongoose from 'mongoose'

let mongoConnected = false

export function isMongoConnected() {
  return mongoConnected && mongoose.connection.readyState === 1
}

export async function connectDB() {
  const uri = process.env.MONGO_URI?.trim()
  if (!uri) {
    console.log(
      '[DB] MONGO_URI not set — using local JSON store (backend/data/store.json). Add MONGO_URI in .env for MongoDB.'
    )
    mongoConnected = false
    return false
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 7000 })
    mongoConnected = true
    console.log('[DB] Connected to MongoDB successfully.')
    return true
  } catch (err) {
    if (err.message?.includes('querySrv')) {
      try {
        dns.setServers(['8.8.8.8', '1.1.1.1'])
        await mongoose.connect(uri, { serverSelectionTimeoutMS: 7000 })
        mongoConnected = true
        console.log('[DB] Connected to MongoDB successfully (via public DNS fallback).')
        return true
      } catch (retryErr) {
        err = retryErr
      }
    }

    mongoConnected = false
    console.warn(
      `[DB] MongoDB connection failed (${err.message}). Falling back to local JSON store.`
    )
    return false
  }
}
