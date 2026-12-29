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

  // Reuse existing active connection (essential for Vercel serverless warm invocations)
  if (mongoose.connection.readyState === 1) {
    mongoConnected = true
    return true
  }

  if (globalThis.__creatorflowMongoPromise) {
    try {
      await globalThis.__creatorflowMongoPromise
      mongoConnected = mongoose.connection.readyState === 1
      return mongoConnected
    } catch {
      globalThis.__creatorflowMongoPromise = null
    }
  }

  const doConnect = async () => {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 })
      console.log('[DB] Connected to MongoDB successfully.')
    } catch (err) {
      if (err.message?.includes('querySrv')) {
        dns.setServers(['8.8.8.8', '1.1.1.1'])
        await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 })
        console.log('[DB] Connected to MongoDB successfully (via public DNS fallback).')
        return
      }
      throw err
    }
  }

  try {
    globalThis.__creatorflowMongoPromise = doConnect()
    await globalThis.__creatorflowMongoPromise
    mongoConnected = mongoose.connection.readyState === 1
    return mongoConnected
  } catch (err) {
    globalThis.__creatorflowMongoPromise = null
    mongoConnected = false
    console.warn(
      `[DB] MongoDB connection failed (${err.message}).${
        process.env.VERCEL ? ' Set a valid MONGO_URI in Vercel Environment Variables.' : ' Falling back to local JSON store.'
      }`
    )
    return false
  }
}
