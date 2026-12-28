import { useState } from 'react'
import { Repeat2 } from 'lucide-react'
import { toast } from 'react-toastify'
import { repurposeContent } from '../services/api'
import ResultCard from '../components/ResultCard'
import BrandVoiceToggle from '../components/BrandVoiceToggle'
import { useAuth } from '../context/useAuth'

const ALL_FORMATS = [
  'X Thread',
  'LinkedIn Post',
  'Instagram Caption',
  'YouTube Hook',
  'Newsletter Snippet',
]
const TONES = ['Engaging', 'Professional', 'Casual', 'Bold', 'Educational']

function ContentRepurposer() {
  const { updateLocalUsage } = useAuth()
  const [sourceText, setSourceText] = useState('')
  const [formats, setFormats] = useState(['X Thread', 'LinkedIn Post', 'Instagram Caption'])
  const [tone, setTone] = useState('Engaging')
  const [useBrandVoice, setUseBrandVoice] = useState(true)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const toggleFormat = (fmt) => {
    setFormats((prev) =>
      prev.includes(fmt) ? prev.filter((item) => item !== fmt) : [...prev, fmt]
    )
  }

  const handleSubmit = async (e) => {
    e?.preventDefault()
    if (!sourceText.trim()) {
      toast.warning('Please paste some content to repurpose.')
      return
    }
    if (formats.length === 0) {
      toast.warning('Select at least one output format.')
      return
    }
    setLoading(true)
    try {
      const { data } = await repurposeContent({ sourceText, formats, tone, useBrandVoice })
      setResult(data.item)
      updateLocalUsage(data.usage)
      toast.success('Content repurposed across selected formats!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to repurpose content.')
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
          <h2 className="text-lg font-semibold text-white">Content Repurposer</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Paste one blog paragraph, transcript, or note and turn it into multi-platform content.
          </p>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-300">Source Content</label>
          <textarea
            rows={6}
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder="Paste your article, video transcript, newsletter, or rough idea here..."
            className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-zinc-300">Target Formats</label>
          <div className="flex flex-wrap gap-2">
            {ALL_FORMATS.map((fmt) => {
              const active = formats.includes(fmt)
              return (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => toggleFormat(fmt)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-violet-500/60 bg-violet-500/20 text-violet-200'
                      : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
                  }`}
                >
                  {fmt}
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-300">Tone</label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
          >
            {TONES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <BrandVoiceToggle checked={useBrandVoice} onChange={setUseBrandVoice} />

        <button
          type="submit"
          disabled={loading}
          className="btn-gradient flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
        >
          <Repeat2 className="h-4 w-4" />
          {loading ? 'Repurposing...' : 'Repurpose Content'}
        </button>
      </form>

      <div className="lg:col-span-7">
        <ResultCard
          item={result}
          loading={loading}
          onRegenerate={() => handleSubmit()}
          emptyText="Paste any source content and select your target formats to multiply your reach."
        />
      </div>
    </div>
  )
}

export default ContentRepurposer
