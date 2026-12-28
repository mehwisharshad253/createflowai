import { useState } from 'react'
import { MessageSquareText } from 'lucide-react'
import { toast } from 'react-toastify'
import { generateCaption } from '../services/api'
import ResultCard from '../components/ResultCard'
import BrandVoiceToggle from '../components/BrandVoiceToggle'
import { useAuth } from '../context/useAuth'

const PLATFORMS = ['Instagram', 'TikTok', 'LinkedIn', 'X / Twitter', 'Facebook']
const TONES = ['Catchy', 'Inspiring', 'Witty', 'Professional', 'Minimal']

function CaptionGenerator() {
  const { updateLocalUsage } = useAuth()
  const [form, setForm] = useState({
    topic: '',
    platform: 'Instagram',
    tone: 'Catchy',
    includeHashtags: true,
    includeEmojis: true,
    useBrandVoice: true,
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleSubmit = async (e) => {
    e?.preventDefault()
    if (!form.topic.trim()) {
      toast.warning('Please describe your post first.')
      return
    }
    setLoading(true)
    try {
      const { data } = await generateCaption(form)
      setResult(data.item)
      updateLocalUsage(data.usage)
      toast.success('Captions generated & saved!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate captions.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="glass-card space-y-4 rounded-2xl p-6 lg:col-span-5"
      >
        <div>
          <h2 className="text-lg font-semibold text-white">Caption Generator</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Generate 3 scroll-stopping caption options with optional emojis and hashtags.
          </p>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-300">What is your post about?</label>
          <textarea
            rows={4}
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            placeholder="e.g., Behind-the-scenes desk setup photo while editing a new SaaS launch video"
            className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">Platform</label>
            <select
              value={form.platform}
              onChange={(e) => setForm({ ...form, platform: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              {PLATFORMS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">Tone</label>
            <select
              value={form.tone}
              onChange={(e) => setForm({ ...form, tone: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              {TONES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 pt-1">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
            <input
              type="checkbox"
              checked={form.includeHashtags}
              onChange={(e) => setForm({ ...form, includeHashtags: e.target.checked })}
              className="h-4 w-4 rounded accent-violet-500"
            />
            Include Hashtags
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
            <input
              type="checkbox"
              checked={form.includeEmojis}
              onChange={(e) => setForm({ ...form, includeEmojis: e.target.checked })}
              className="h-4 w-4 rounded accent-violet-500"
            />
            Include Emojis
          </label>
        </div>

        <BrandVoiceToggle
          checked={form.useBrandVoice}
          onChange={(checked) => setForm({ ...form, useBrandVoice: checked })}
        />

        <button
          type="submit"
          disabled={loading}
          className="btn-gradient flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
        >
          <MessageSquareText className="h-4 w-4" />
          {loading ? 'Writing Captions...' : 'Generate Captions'}
        </button>
      </form>

      <div className="lg:col-span-7">
        <ResultCard
          item={result}
          loading={loading}
          onRegenerate={() => handleSubmit()}
          emptyText="Describe your photo, reel, or update to receive 3 caption variations ready to post."
        />
      </div>
    </div>
  )
}

export default CaptionGenerator
