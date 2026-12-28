import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { toast } from 'react-toastify'
import { generateContent } from '../services/api'
import ResultCard from '../components/ResultCard'
import BrandVoiceToggle from '../components/BrandVoiceToggle'
import { useAuth } from '../context/useAuth'

const CONTENT_TYPES = ['Blog Post', 'Blog Outline', 'LinkedIn Post', 'Newsletter', 'Post Ideas']
const TONES = ['Professional', 'Casual', 'Educational', 'Inspiring', 'Bold']
const LENGTHS = ['Short', 'Medium', 'Long']

function ContentGenerator() {
  const { updateLocalUsage } = useAuth()
  const [form, setForm] = useState({
    topic: '',
    contentType: 'Blog Post',
    tone: 'Educational',
    audience: 'Content Creators',
    length: 'Medium',
    useBrandVoice: true,
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleSubmit = async (e) => {
    e?.preventDefault()
    if (!form.topic.trim()) {
      toast.warning('Please enter a topic first.')
      return
    }
    setLoading(true)
    try {
      const { data } = await generateContent(form)
      setResult(data.item)
      updateLocalUsage(data.usage)
      toast.success('Content generated & saved to History!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate content.')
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
          <h2 className="text-lg font-semibold text-white">AI Content Generator</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Generate ideas, blog posts, newsletters, and social content in seconds.
          </p>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-300">Topic or Idea</label>
          <textarea
            rows={4}
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            placeholder="e.g., How solo creators can plan 30 days of content in one afternoon"
            className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">Content Type</label>
            <select
              value={form.contentType}
              onChange={(e) => setForm({ ...form, contentType: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              {CONTENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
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

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">Target Audience</label>
            <input
              type="text"
              value={form.audience}
              onChange={(e) => setForm({ ...form, audience: e.target.value })}
              placeholder="e.g., Founders, Designers"
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">Length</label>
            <select
              value={form.length}
              onChange={(e) => setForm({ ...form, length: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              {LENGTHS.map((l) => (
                <option key={l} value={l}>
                  {l}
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
          <Sparkles className="h-4 w-4" />
          {loading ? 'Generating...' : 'Generate Content'}
        </button>
      </form>

      <div className="lg:col-span-7">
        <ResultCard
          item={result}
          loading={loading}
          onRegenerate={() => handleSubmit()}
          emptyText="Enter a topic, choose your format and tone, and let AI draft your next piece."
        />
      </div>
    </div>
  )
}

export default ContentGenerator
