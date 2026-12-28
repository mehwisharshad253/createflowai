import { useEffect, useState } from 'react'
import { Mic2, Save, Sparkles, CheckCircle2 } from 'lucide-react'
import { toast } from 'react-toastify'
import { getBrandVoice, saveBrandVoice } from '../services/api'
import { useAuth } from '../context/useAuth'

const LANGUAGES = ['English', 'Roman Urdu', 'Urdu', 'English + Roman Urdu']

const PRESETS = [
  {
    label: 'Roman Urdu Creator',
    data: {
      brandName: 'CreatorFlow Studio',
      niche: 'Tech, AI tools & creator tips',
      language: 'Roman Urdu',
      tone: 'Friendly, energetic & relatable',
      targetAudience: 'Pakistani & Indian creators aged 18-30',
      ctaStyle: 'Save this post aur comment mein "AI" likho!',
      avoidWords: 'delve, tapestry, leverage, revolutionary',
      sampleStyle:
        'Agar tum abhi bhi ghanton laga kar scripts likh rahe ho to yeh 3 steps try karo — time half ho jayega!',
    },
  },
  {
    label: 'eBay / E-commerce Seller',
    data: {
      brandName: 'SmartSell Lab',
      niche: 'eBay reselling, product research & online stores',
      language: 'English',
      tone: 'Clear, practical & results-driven',
      targetAudience: 'eBay, Shopify & Etsy sellers wanting higher sales',
      ctaStyle: 'Save this checklist and follow for daily seller tips.',
      avoidWords: 'synergy, game-changer, unlock your potential',
      sampleStyle:
        'Most sellers lose clicks on weak titles. Swap your first 4 words for buyer keywords and watch impressions jump.',
    },
  },
  {
    label: 'SaaS / Startup Founder',
    data: {
      brandName: 'BuildInPublic HQ',
      niche: 'SaaS building, indie hacking & productivity',
      language: 'English + Roman Urdu',
      tone: 'Honest, sharp & story-driven',
      targetAudience: 'Solo developers, freelancers & first-time founders',
      ctaStyle: 'Follow the journey — drop your feedback below.',
      avoidWords: 'hustle, crush it, 10x ninja',
      sampleStyle:
        'Real talk: users do not care about your tech stack. They care if your app saves them 30 minutes every day.',
    },
  },
]

function BrandVoice() {
  const { updateLocalBrandVoice } = useAuth()
  const [form, setForm] = useState({
    brandName: '',
    niche: '',
    language: 'English',
    tone: 'Friendly & Confident',
    targetAudience: '',
    ctaStyle: '',
    avoidWords: '',
    sampleStyle: '',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)

  useEffect(() => {
    getBrandVoice()
      .then(({ data }) => {
        if (data.brandVoice) {
          setForm((prev) => ({ ...prev, ...data.brandVoice }))
        }
      })
      .catch(() => {
        toast.error('Failed to load Brand Voice.')
      })
      .finally(() => setLoading(false))
  }, [])

  const updateField = (patch) => {
    setForm((prev) => ({ ...prev, ...patch }))
    setDirty(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const { data } = await saveBrandVoice(form)
      updateLocalBrandVoice(data.brandVoice)
      setDirty(false)
      toast.success('Brand Voice saved! Every AI tool will now write in your style.')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save Brand Voice.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="glass-card rounded-2xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/15 text-fuchsia-300">
              <Mic2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Your Brand Voice</h2>
              <p className="mt-1 text-sm text-zinc-400">
                Set your style once — every AI generator & Campaign Kit automatically writes in
                your unique voice, language, and audience style.
              </p>
            </div>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
              dirty
                ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {dirty ? 'Unsaved changes' : 'Saved in MongoDB'}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-xs text-zinc-500">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            Quick presets:
          </span>
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setForm(preset.data)
                setDirty(true)
                toast.info(`Loaded "${preset.label}" preset — click Save to apply!`)
              }}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-violet-500/40 hover:bg-violet-500/15 hover:text-white"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="glass-card rounded-2xl py-12 text-center text-sm text-zinc-400">
          Loading your Brand Voice...
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="glass-card space-y-5 rounded-2xl p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Brand / Channel / Store Name</label>
              <input
                type="text"
                value={form.brandName}
                onChange={(e) => updateField({ brandName: e.target.value })}
                placeholder="e.g., SmartSell Lab or Mehwish Creates"
                className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Primary Language</label>
              <select
                value={form.language}
                onChange={(e) => updateField({ language: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Niche / Industry</label>
              <input
                type="text"
                value={form.niche}
                onChange={(e) => updateField({ niche: e.target.value })}
                placeholder="e.g., eBay reselling, AI tutorials, Fitness"
                className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Voice Tone</label>
              <input
                type="text"
                value={form.tone}
                onChange={(e) => updateField({ tone: e.target.value })}
                placeholder="e.g., Friendly, punchy & practical"
                className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Target Audience</label>
              <input
                type="text"
                value={form.targetAudience}
                onChange={(e) => updateField({ targetAudience: e.target.value })}
                placeholder="e.g., Beginner creators & online sellers"
                className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Favorite Call-to-Action (CTA)</label>
              <input
                type="text"
                value={form.ctaStyle}
                onChange={(e) => updateField({ ctaStyle: e.target.value })}
                placeholder="e.g., Save this post & comment 'GUIDE'"
                className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">Words / Clichés to Avoid</label>
            <input
              type="text"
              value={form.avoidWords}
              onChange={(e) => updateField({ avoidWords: e.target.value })}
              placeholder="e.g., delve, game-changer, synergy, unlock your potential"
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">
              Sample Writing Style (paste 1-2 lines of how you actually talk)
            </label>
            <textarea
              rows={3}
              value={form.sampleStyle}
              onChange={(e) => updateField({ sampleStyle: e.target.value })}
              placeholder="Paste a real caption, hook, or short intro so AI copies your natural rhythm..."
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="btn-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Brand Voice'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

export default BrandVoice
