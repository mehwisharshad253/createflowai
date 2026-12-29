import { useState, useMemo } from 'react'
import { Copy, Check, RefreshCw, Download, Sparkles, Clock, Hash, Gauge } from 'lucide-react'
import { toast } from 'react-toastify'
import { updateHistoryItem } from '../services/api'

const STATUS_OPTIONS = [
  { value: 'idea', label: 'Idea' },
  { value: 'draft', label: 'Draft' },
  { value: 'ready', label: 'Ready' },
  { value: 'posted', label: 'Posted' },
]

function analyzeOutput(text = '') {
  const trimmed = text.trim()
  if (!trimmed) return null
  const words = trimmed.split(/\s+/).filter(Boolean).length
  const speakingSec = Math.round((words / 145) * 60)
  const hashtags = (trimmed.match(/#[a-zA-Z0-9_]+/g) || []).length
  const hasCTA = /\b(save|comment|follow|share|subscribe|click|link|dm|likho|batao|drop|bookmark)\b/i.test(
    trimmed
  )
  const hasHook = /[?!]|🔥|✨|🚀|👇|\b(stop|secret|never|why|how|agar)\b/iu.test(
    trimmed.slice(0, 140)
  )
  let score = 62
  if (words >= 30) score += 10
  if (hasHook) score += 12
  if (hasCTA) score += 10
  if (hashtags > 0) score += 6
  return {
    words,
    speakingLabel: speakingSec >= 60 ? `${(speakingSec / 60).toFixed(1)}m speak` : `${speakingSec}s speak`,
    hashtags,
    hasCTA,
    hasHook,
    score: Math.min(99, score),
  }
}

function ResultCard({ item, loading, onRegenerate, emptyText }) {
  const [copied, setCopied] = useState(false)
  const [statusOverride, setStatusOverride] = useState(null)
  const status =
    statusOverride && item?.id && statusOverride.id === item.id
      ? statusOverride.status
      : item?.status || 'draft'

  const metrics = useMemo(() => analyzeOutput(item?.output), [item?.output])

  const handleStatusChange = async (nextStatus) => {
    setStatusOverride({ id: item?.id, status: nextStatus })
    if (!item?.id) return
    try {
      await updateHistoryItem(item.id, { status: nextStatus })
      toast.success(`Moved to "${nextStatus}" in Content Pipeline!`)
    } catch {
      toast.error('Could not update pipeline status.')
    }
  }

  const handleCopy = async () => {
    if (!item?.output) return
    try {
      await navigator.clipboard.writeText(item.output)
      setCopied(true)
      toast.success('Copied to clipboard!')
      setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.error('Failed to copy text.')
    }
  }

  const handleDownload = () => {
    if (!item?.output) return
    const blob = new Blob([item.output], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${item.type || 'creatorflow'}-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Downloaded as .txt')
  }

  return (
    <div className="glass-card flex h-full min-h-[380px] flex-col rounded-2xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-400" />
          <h3 className="text-sm font-semibold text-white">Generated Output</h3>
          {item?.mode && (
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                item.mode === 'gemini'
                  ? 'border border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                  : 'border border-amber-500/30 bg-amber-500/15 text-amber-300'
              }`}
            >
              {item.mode === 'gemini' ? 'Gemini AI' : 'Demo Mode'}
            </span>
          )}
          {item?.inputs?.usedBrandVoice && (
            <span className="rounded-full border border-fuchsia-500/30 bg-fuchsia-500/15 px-2 py-0.5 text-[11px] font-medium text-fuchsia-300">
              Brand Voice
            </span>
          )}
        </div>

        {item?.output && !loading && (
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={status}
              onChange={(e) => handleStatusChange(e.target.value)}
              title="Pipeline status"
              className="rounded-lg border border-white/10 bg-[#0b0b14] px-2 py-1.5 text-xs text-zinc-200 outline-none focus:border-violet-500"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  Pipeline: {opt.label}
                </option>
              ))}
            </select>
            {onRegenerate && (
              <button
                type="button"
                onClick={onRegenerate}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-white/10 hover:text-white"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Regenerate
              </button>
            )}
            <button
              type="button"
              onClick={handleDownload}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-white/10 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Save
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="btn-gradient flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-white"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        )}
      </div>

      {metrics && !loading && (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-b border-white/5 pb-3 text-[11px]">
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-semibold text-emerald-300">
            <Gauge className="h-3 w-3" />
            Score {metrics.score}/100
          </span>
          <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-zinc-300">
            {metrics.words} words
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 text-zinc-300">
            <Clock className="h-3 w-3 text-violet-400" />
            {metrics.speakingLabel}
          </span>
          {metrics.hashtags > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 text-zinc-300">
              <Hash className="h-3 w-3 text-fuchsia-400" />
              {metrics.hashtags} tags
            </span>
          )}
          <span
            className={`rounded-full px-2.5 py-0.5 ${
              metrics.hasHook ? 'bg-violet-500/15 text-violet-300' : 'bg-white/5 text-zinc-500'
            }`}
          >
            {metrics.hasHook ? '✓ Hook' : 'No hook'}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 ${
              metrics.hasCTA ? 'bg-sky-500/15 text-sky-300' : 'bg-white/5 text-zinc-500'
            }`}
          >
            {metrics.hasCTA ? '✓ CTA' : 'No CTA'}
          </span>
        </div>
      )}

      <div className="mt-4 flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-3 text-center">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-violet-500/30 border-t-violet-400" />
            <p className="text-sm font-medium text-zinc-200">Crafting your content...</p>
            <p className="text-xs text-zinc-500">Applying your settings and brand voice</p>
          </div>
        ) : item?.output ? (
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-200">
            {item.output}
          </pre>
        ) : (
          <div className="flex h-full min-h-[260px] flex-col items-center justify-center px-6 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-zinc-300">Your AI output will appear here</p>
            <p className="mt-1 max-w-xs text-xs text-zinc-500">
              {emptyText || 'Fill out the form on the left and click Generate.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ResultCard
