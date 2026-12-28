import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Rocket,
  Copy,
  Check,
  Download,
  KanbanSquare,
  Sparkles,
  Image as ImageIcon,
  Video,
  MessageSquareText,
  FileText,
  ListChecks,
} from 'lucide-react'
import { toast } from 'react-toastify'
import { generateCampaignKit } from '../services/api'
import BrandVoiceToggle from '../components/BrandVoiceToggle'
import { useAuth } from '../context/useAuth'

const GOALS = ['Grow Audience', 'Drive Sales', 'Product Launch', 'Promote Video', 'Educate & Build Trust']
const PACK_TYPES = [
  'Creator Launch Pack',
  'eBay / E-commerce Product Launch',
  'Short-Form Viral Pack',
  'SaaS / Startup Announcement',
]

function SectionCard({ title, icon: Icon, accent, copyText, children }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText)
      setCopied(true)
      toast.success(`${title} copied!`)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      toast.error('Copy failed.')
    }
  }

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${accent}`}>
            <Icon className="h-4 w-4" />
          </div>
          <h3 className="text-sm font-semibold text-white">{title}</h3>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-300 hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      {children}
    </div>
  )
}

function CampaignKit() {
  const { updateLocalUsage } = useAuth()
  const [form, setForm] = useState({
    topic: '',
    goal: 'Grow Audience',
    packType: 'Creator Launch Pack',
    useBrandVoice: true,
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.topic.trim()) {
      toast.warning('Enter a topic or product idea first.')
      return
    }
    setLoading(true)
    try {
      const { data } = await generateCampaignKit(form)
      setResult(data.item)
      updateLocalUsage(data.usage)
      toast.success('Full Campaign Kit generated & added to Pipeline (Ready)!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate Campaign Kit.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopyAll = async () => {
    if (!result?.output) return
    try {
      await navigator.clipboard.writeText(result.output)
      toast.success('Entire Campaign Kit copied!')
    } catch {
      toast.error('Copy failed.')
    }
  }

  const handleDownload = () => {
    if (!result?.output) return
    const blob = new Blob([result.output], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `campaign-kit-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Campaign Kit downloaded!')
  }

  const sections = result?.sections

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/25 to-violet-500/25 text-fuchsia-300 border border-fuchsia-500/30">
              <Rocket className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">1-Click Campaign Kit</h2>
              <p className="mt-1 text-sm text-zinc-400">
                Enter one topic or product — get 5 viral titles, thumbnail text, 60s script,
                Instagram caption, X thread, and LinkedIn post in a single click.
              </p>
            </div>
          </div>
          <Link
            to="/pipeline"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10"
          >
            <KanbanSquare className="h-4 w-4 text-violet-400" />
            Open Pipeline
          </Link>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-12">
          <div className="space-y-1.5 md:col-span-6">
            <label className="text-xs font-medium text-zinc-300">Topic, Video Idea, or Product</label>
            <input
              type="text"
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
              placeholder="e.g., How to start reselling on eBay with $100"
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
            />
          </div>

          <div className="space-y-1.5 md:col-span-3">
            <label className="text-xs font-medium text-zinc-300">Primary Goal</label>
            <select
              value={form.goal}
              onChange={(e) => setForm({ ...form, goal: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              {GOALS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5 md:col-span-3">
            <label className="text-xs font-medium text-zinc-300">Pack Template</label>
            <select
              value={form.packType}
              onChange={(e) => setForm({ ...form, packType: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            >
              {PACK_TYPES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="sm:max-w-md sm:flex-1">
            <BrandVoiceToggle
              checked={form.useBrandVoice}
              onChange={(checked) => setForm({ ...form, useBrandVoice: checked })}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-gradient inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
          >
            <Sparkles className="h-4 w-4" />
            {loading ? 'Building Campaign Kit...' : 'Generate Full Campaign Kit'}
          </button>
        </div>
      </form>

      {loading && (
        <div className="glass-card flex flex-col items-center justify-center gap-3 rounded-2xl py-20 text-center">
          <div className="h-11 w-11 animate-spin rounded-full border-2 border-violet-500/30 border-t-fuchsia-400" />
          <p className="text-base font-medium text-white">Creating your 6-asset launch pack...</p>
          <p className="text-xs text-zinc-400">
            Titles, thumbnails, script, Instagram caption, X thread & LinkedIn post
          </p>
        </div>
      )}

      {!loading && result && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold text-white">{result.title}</h3>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  result.mode === 'gemini'
                    ? 'border border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                    : 'border border-amber-500/30 bg-amber-500/15 text-amber-300'
                }`}
              >
                {result.mode === 'gemini' ? 'Gemini AI' : 'Demo Mode'}
              </span>
              {result.inputs?.usedBrandVoice && (
                <span className="rounded-full border border-fuchsia-500/30 bg-fuchsia-500/15 px-2.5 py-0.5 text-[11px] font-medium text-fuchsia-300">
                  Brand Voice Applied
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-200 hover:bg-white/10"
              >
                <Download className="h-3.5 w-3.5" />
                Download .txt
              </button>
              <button
                type="button"
                onClick={handleCopyAll}
                className="btn-gradient inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Entire Kit
              </button>
            </div>
          </div>

          {sections ? (
            <div className="grid gap-4 lg:grid-cols-2">
              <SectionCard
                title="5 Viral Titles / Hooks"
                icon={ListChecks}
                accent="bg-violet-500/15 text-violet-300"
                copyText={(sections.titles || []).map((t, i) => `${i + 1}. ${t}`).join('\n')}
              >
                <ol className="list-decimal space-y-2 pl-5 text-sm text-zinc-200">
                  {(sections.titles || []).map((title, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {title}
                    </li>
                  ))}
                </ol>
              </SectionCard>

              <SectionCard
                title="Thumbnail Text Ideas"
                icon={ImageIcon}
                accent="bg-amber-500/15 text-amber-300"
                copyText={(sections.thumbnailText || []).join('\n')}
              >
                <div className="flex flex-wrap gap-2.5">
                  {(sections.thumbnailText || []).map((txt, idx) => (
                    <span
                      key={idx}
                      className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-sm font-bold tracking-wide text-amber-200"
                    >
                      {txt}
                    </span>
                  ))}
                </div>
              </SectionCard>

              <SectionCard
                title="60s Video Script"
                icon={Video}
                accent="bg-blue-500/15 text-blue-300"
                copyText={sections.videoScript}
              >
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-200">
                  {sections.videoScript}
                </pre>
              </SectionCard>

              <SectionCard
                title="Instagram Caption & Hashtags"
                icon={MessageSquareText}
                accent="bg-fuchsia-500/15 text-fuchsia-300"
                copyText={sections.instagramCaption}
              >
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-200">
                  {sections.instagramCaption}
                </pre>
              </SectionCard>

              <SectionCard
                title="X / Twitter Thread"
                icon={FileText}
                accent="bg-sky-500/15 text-sky-300"
                copyText={sections.xThread}
              >
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-200">
                  {sections.xThread}
                </pre>
              </SectionCard>

              <SectionCard
                title="LinkedIn Post"
                icon={FileText}
                accent="bg-indigo-500/15 text-indigo-300"
                copyText={sections.linkedinPost}
              >
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-200">
                  {sections.linkedinPost}
                </pre>
              </SectionCard>
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-6">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-200">
                {result.output}
              </pre>
            </div>
          )}
        </div>
      )}

      {!loading && !result && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['5 Viral Titles', 'Scroll-stopping angles ready for YouTube & blogs'],
            ['Thumbnail Text', 'Ultra-short 2–4 word punchy overlays'],
            ['60s Video Script', 'Hook, body beats & closing CTA with timestamps'],
            ['Instagram Caption', 'Engaging copy plus targeted hashtags'],
            ['X / Twitter Thread', 'Ready-to-post numbered thread breakdown'],
            ['LinkedIn Post', 'Crisp short-line format with discussion hook'],
          ].map(([title, desc]) => (
            <div key={title} className="glass-card rounded-2xl p-5 opacity-80">
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-1 text-xs text-zinc-400">{desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CampaignKit
