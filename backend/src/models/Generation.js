import mongoose from 'mongoose'

const generationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: {
      type: String,
      required: true,
      enum: ['content', 'script', 'caption', 'repurpose', 'campaign', 'idea'],
      index: true,
    },
    status: {
      type: String,
      default: 'draft',
      enum: ['idea', 'draft', 'ready', 'posted'],
      index: true,
    },
    scheduledDate: { type: String, default: '' },
    title: { type: String, required: true, trim: true },
    prompt: { type: String, required: true },
    inputs: { type: mongoose.Schema.Types.Mixed, default: {} },
    output: { type: String, required: true },
    sections: { type: mongoose.Schema.Types.Mixed, default: null },
    mode: { type: String, default: 'demo', enum: ['gemini', 'demo', 'manual'] },
  },
  { timestamps: true }
)

generationSchema.methods.toSafeJSON = function () {
  return {
    id: this._id.toString(),
    userId: this.userId.toString(),
    type: this.type,
    status: this.status || 'draft',
    scheduledDate: this.scheduledDate || '',
    title: this.title,
    prompt: this.prompt,
    inputs: this.inputs,
    output: this.output,
    sections: this.sections || null,
    mode: this.mode,
    createdAt: this.createdAt,
  }
}

export default mongoose.model('Generation', generationSchema)
