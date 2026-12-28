import { useState } from 'react'
import { Video } from 'lucide-react'
import { toast } from 'react-toastify'
import { generateScript } from '../services/api'
import ResultCard from '../components/ResultCard'
import BrandVoiceToggle from '../components/BrandVoiceToggle'
import { useAuth } from '../context/useAuth'

const PLATFORMS = ['YouTube Shorts', 'TikTok', 'Instagram Reels', 'YouTube Long-Form']
const DURATIONS = ['30 seconds', '60 seconds', '3 minutes', '8 minutes']
const TONES = ['Energetic', 'Storytelling', 'Educational', 'Funny', 'Calm']
const HOOKS = ['Curiosity', 'Bold Claim', 'Question', 'Pain Point']

function ScriptGenerator() {
  const { updateLocalUsage } = useAuth()
  const [form, setForm] = useState({
    topic: '',
    platform: 'YouTube Shorts',
    duration: '60 seconds',
    tone: 'Energetic',
    hookStyle: 'Curiosity',
    useBrandVoice: true,
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleSubmit = async (e) => {
    e?.preventDefault()
    if (!form.topic.trim()) {
      toast.warning('Please enter a video topic first.')
      return
    }
    setLoading(true)
    try {
      const { data } = await generateScript(form)
      setResult(data.item)
      updateLocalUsage(data.usage)
      toast.success('Video script generated & saved!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate script.')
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
          <h2 className="text-lg font-semibold text-white">Video Script Generator</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Create timestamped hooks, visual cues, and CTAs for YouTube, TikTok, and Reels.
          </p>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-300">Video Topic</label>
          <textarea
            rows={4}
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            placeholder="e.g., 5 editing tricks that make short videos go viral"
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
            <label className="text-xs font-medium text-zinc-300">Duration</label>
            <select
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              {DURATIONS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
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

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">Hook Style</label>
            <select
              value={form.hookStyle}
              onChange={(e) => setForm({ ...form, hookStyle: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              {HOOKS.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>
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
          <Video className="h-4 w-4" />
          {loading ? 'Writing Script...' : 'Generate Script'}
        </button>
      </form>

      <div className="lg:col-span-7">
        <ResultCard
          item={result}
          loading={loading}
          onRegenerate={() => handleSubmit()}
          emptyText="Pick a platform, duration, and hook style to generate a ready-to-film video script."
        />
      </div>
    </div>
  )
}

export default ScriptGenerator
