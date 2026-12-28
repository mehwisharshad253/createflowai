import mongoose from 'mongoose'

const brandVoiceSchema = new mongoose.Schema(
  {
    brandName: { type: String, default: '', trim: true },
    niche: { type: String, default: '', trim: true },
    language: {
      type: String,
      default: 'English',
      enum: ['English', 'Roman Urdu', 'Urdu', 'English + Roman Urdu'],
    },
    tone: { type: String, default: 'Friendly & Confident', trim: true },
    targetAudience: { type: String, default: '', trim: true },
    ctaStyle: { type: String, default: '', trim: true },
    avoidWords: { type: String, default: '', trim: true },
    sampleStyle: { type: String, default: '', trim: true },
  },
  { _id: false }
)

const usageSchema = new mongoose.Schema(
  {
    period: { type: String, default: '' }, // YYYY-MM
    count: { type: Number, default: 0 },
  },
  { _id: false }
)

const PLAN_LIMITS = {
  'Free Plan': 15,
  'Pro Plan': 500,
}

export function getPlanLimit(plan = 'Free Plan') {
  return PLAN_LIMITS[plan] ?? 15
}

export function getCurrentPeriod() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  return `${now.getFullYear()}-${month}`
}

export function formatUsage(usage, plan = 'Free Plan') {
  const period = getCurrentPeriod()
  const activeCount = usage?.period === period ? Number(usage.count || 0) : 0
  const limit = getPlanLimit(plan)
  return {
    period,
    count: activeCount,
    limit,
    remaining: Math.max(0, limit - activeCount),
  }
}

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    plan: { type: String, default: 'Free Plan', enum: ['Free Plan', 'Pro Plan'] },
    brandVoice: { type: brandVoiceSchema, default: () => ({}) },
    usage: { type: usageSchema, default: () => ({ period: getCurrentPeriod(), count: 0 }) },
  },
  { timestamps: true }
)

userSchema.methods.toSafeJSON = function () {
  return {
    id: this._id.toString(),
    name: this.name,
    email: this.email,
    plan: this.plan,
    brandVoice: this.brandVoice || {},
    usage: formatUsage(this.usage, this.plan),
    createdAt: this.createdAt,
  }
}

export default mongoose.model('User', userSchema)
