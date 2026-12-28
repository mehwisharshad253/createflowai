import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import {
  Rocket,
  Mic2,
  KanbanSquare,
  ArrowRight,
  Check,
  X,
  Sparkles,
  FileText,
  Video,
  MessageSquareText,
  Repeat2,
  ChevronDown,
  ShoppingBag,
  Users,
  Clapperboard,
  Zap,
} from 'lucide-react'
import { useAuth } from '../context/useAuth'

const highlights = [
  {
    icon: Mic2,
    title: 'Brand Voice Memory',
    desc: 'Save your language (English, Roman Urdu, Urdu), niche, tone, and CTA once. Every AI tool writes in your exact voice automatically.',
    accent: 'bg-violet-500/15 text-violet-300 border-violet-500/25',
  },
  {
    icon: Rocket,
    title: '1-Click Campaign Kit',
    desc: 'Turn one topic or product into 5 viral titles, thumbnail text, a 60s video script, Instagram caption, X thread, and LinkedIn post.',
    accent: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/25',
  },
  {
    icon: KanbanSquare,
    title: 'Pipeline & Content Calendar',
    desc: 'Move every asset from Idea → Drafting → Ready → Posted on a Kanban board or monthly calendar with one-click scheduling.',
    accent: 'bg-sky-500/15 text-sky-300 border-sky-500/25',
  },
]

const comparison = [
  ['Remembers your Brand Voice & language', false, true],
  ['1-click 6-asset Campaign Kit (structured cards)', false, true],
  ['Native Roman Urdu & English creator mode', false, true],
  ['Kanban Pipeline + Monthly Content Calendar', false, true],
  ['Automatic AI fallback on API spikes', false, true],
  ['Content Readiness Score (Hook, CTA, Speak time)', false, true],
  ['Searchable MongoDB history library', false, true],
]

const useCases = [
  {
    icon: Clapperboard,
    title: 'YouTube & TikTok Creators',
    desc: 'Plan weekly Shorts, generate timestamped hooks & thumbnail text, and stay consistent without burnout.',
  },
  {
    icon: ShoppingBag,
    title: 'eBay & E-commerce Sellers',
    desc: 'Launch products faster with benefit-driven titles, ad scripts, captions, and multi-platform promo kits.',
  },
  {
    icon: Users,
    title: 'Freelancers & Agencies',
    desc: 'Turn one client brief into a full week of scheduled posts in minutes using saved Brand Voice profiles.',
  },
]

const faqs = [
  {
    q: 'How is CreatorFlow AI different from ChatGPT or Gemini?',
    a: 'ChatGPT gives you a blank chat box where you rewrite prompts every day. CreatorFlow AI remembers your Brand Voice permanently, generates 6-asset Campaign Kits in one click, scores readiness (hook/CTA/speaking time), and tracks everything in a Kanban Pipeline & Calendar.',
  },
  {
    q: 'Does it really support Roman Urdu?',
    a: 'Yes! Set your Brand Voice language to Roman Urdu, Urdu, English, or English + Roman Urdu, and every single tool — including all 6 Campaign Kit cards — writes strictly in that style.',
  },
  {
    q: 'Can I start for free?',
    a: 'Absolutely. The Free Plan includes 15 AI generations every month, Brand Voice memory, Campaign Kits, the Pipeline board, and the Calendar — no credit card required.',
  },
  {
    q: 'Is my data private and saved securely?',
    a: 'Yes. Accounts use bcrypt-hashed passwords, JWT authentication, rate limiting, and user-scoped MongoDB storage so only you can view your saved content.',
  },
]

function Landing() {
  const { user, loading } = useAuth()
  const [openFaq, setOpenFaq] = useState(0)

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="min-h-screen text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#09090f]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-500 to-indigo-500 text-base font-extrabold text-white shadow-lg shadow-violet-600/30">
              C
            </div>
            <span className="text-base font-bold tracking-tight">
              CreatorFlow <span className="gradient-text">AI</span>
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-medium text-zinc-400 md:flex">
            <a href="#features" className="hover:text-white">
              Features
            </a>
            <a href="#compare" className="hover:text-white">
              Why Us
            </a>
            <a href="#pricing" className="hover:text-white">
              Pricing
            </a>
            <a href="#faq" className="hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="btn-gradient inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-white"
            >
              Start Free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-22">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-200">
            <Sparkles className="h-3.5 w-3.5" />
            Powered by Gemini AI · Built for Creators, Sellers & Agencies
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
            Stop prompting from scratch.{' '}
            <span className="gradient-text">Ship full content campaigns</span> in one click.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            One workspace that remembers your Brand Voice, generates 6-asset launch kits in English
            or Roman Urdu, scores readiness, and manages your entire content calendar.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/register"
              className="btn-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
            >
              Create Free Workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10"
            >
              Try Live Demo
            </Link>
          </div>

          {/* Interactive Product Preview Window */}
          <div className="mx-auto mt-14 max-w-5xl rounded-2xl border border-violet-500/25 bg-[#0d0d16]/90 p-2 shadow-2xl shadow-violet-950/60">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                <span className="ml-2 text-[11px] text-zinc-500">creatorflow-ai / campaign-kit</span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
                <Zap className="h-2.5 w-2.5" /> Gemini Live
              </span>
            </div>

            <div className="grid gap-3 p-4 text-left md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-[#12121f] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-violet-300">5 Viral Titles</span>
                  <span className="rounded bg-fuchsia-500/20 px-1.5 py-0.5 text-[9px] text-fuchsia-200">
                    Roman Urdu
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-200">
                  1. AI se sirf 10 minute mein YouTube Shorts banayein!
                  <br />
                  2. Ghanton ka kaam ab 10 minute mein, yeh AI try karo!
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#12121f] p-4">
                <span className="text-[11px] font-semibold text-amber-300">Thumbnail Text</span>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {['10 MIN SHORTS', 'AI SECRET', 'VIRAL HOOK'].map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-[10px] font-bold text-amber-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-[10px] text-emerald-300">✓ Readiness Score 94/100</p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#12121f] p-4">
                <span className="text-[11px] font-semibold text-sky-300">Pipeline & Calendar</span>
                <div className="mt-2.5 space-y-1.5 text-[10px]">
                  <div className="flex items-center justify-between rounded-md bg-violet-500/15 px-2 py-1 text-violet-200">
                    <span>Campaign Kit: eBay Tips</span>
                    <span>Ready</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md bg-emerald-500/15 px-2 py-1 text-emerald-200">
                    <span>60s Viral Script</span>
                    <span>Posted</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {[
              [FileText, 'Content Generator'],
              [Video, 'Script Generator'],
              [MessageSquareText, 'Caption Generator'],
              [Repeat2, 'Content Repurposer'],
            ].map(([Icon, name]) => (
              <span
                key={name}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300"
              >
                <Icon className="h-3.5 w-3.5 text-violet-400" />
                {name}
              </span>
            ))}
          </div>
        </section>

        {/* Highlights */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-white">Everything creators actually need</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Built as a complete workflow system — not just another chat window.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {highlights.map(({ icon: Icon, title, desc, accent }) => (
              <div key={title} className="glass-card glass-card-hover rounded-2xl p-6">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section id="compare" className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-white">Why CreatorFlow AI over raw chat?</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Save 45+ minutes per post with structured workflows built for publishing.
            </p>
          </div>

          <div className="glass-card overflow-hidden rounded-2xl">
            <div className="grid grid-cols-12 border-b border-white/10 bg-white/[0.03] px-5 py-3.5 text-xs font-semibold uppercase tracking-wide">
              <div className="col-span-6 text-zinc-400">Capability</div>
              <div className="col-span-3 text-center text-zinc-400">Blank ChatGPT</div>
              <div className="col-span-3 text-center text-violet-300">CreatorFlow AI</div>
            </div>
            <div className="divide-y divide-white/5">
              {comparison.map(([feature, rawHas, cfHas]) => (
                <div key={feature} className="grid grid-cols-12 items-center px-5 py-3.5 text-sm">
                  <div className="col-span-6 text-zinc-200">{feature}</div>
                  <div className="col-span-3 flex justify-center">
                    {rawHas ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <X className="h-4 w-4 text-zinc-600" />
                    )}
                  </div>
                  <div className="col-span-3 flex justify-center">
                    {cfHas && (
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/20 text-violet-300">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-5 md:grid-cols-3">
            {useCases.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="glass-card rounded-2xl p-6">
                <Icon className="h-6 w-6 text-fuchsia-400" />
                <h3 className="mt-3 text-base font-semibold text-white">{title}</h3>
                <p className="mt-1.5 text-sm text-zinc-400">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white">Simple, transparent pricing</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Start free and upgrade when your content workflow grows.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="glass-card flex flex-col justify-between rounded-2xl p-7">
              <div>
                <p className="text-sm font-medium text-zinc-400">Free Plan</p>
                <p className="mt-2 text-4xl font-bold text-white">
                  $0<span className="text-sm font-normal text-zinc-500"> / month</span>
                </p>
                <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                  {[
                    '15 AI generations per month',
                    'Brand Voice memory (English / Roman Urdu / Urdu)',
                    '1-Click Campaign Kits',
                    'Pipeline Board & Monthly Calendar',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/register"
                className="mt-7 inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Get Started Free
              </Link>
            </div>

            <div className="glass-card flex flex-col justify-between rounded-2xl border border-violet-500/40 bg-gradient-to-br from-violet-600/15 via-[#141422] to-fuchsia-600/10 p-7">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-violet-300">Pro Plan</p>
                  <span className="rounded-full border border-fuchsia-500/30 bg-fuchsia-500/20 px-2.5 py-0.5 text-[10px] font-bold text-fuchsia-200">
                    POPULAR
                  </span>
                </div>
                <p className="mt-2 text-4xl font-bold text-white">
                  $15<span className="text-sm font-normal text-zinc-400"> / month</span>
                </p>
                <ul className="mt-6 space-y-3 text-sm text-zinc-200">
                  {[
                    '500 AI generations per month',
                    'Priority Gemini model routing & fallback',
                    'Unlimited Pipeline cards & Calendar scheduling',
                    'Ctrl+K Command Palette & 7-day analytics',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/register"
                className="btn-gradient mt-7 inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
              >
                Start Free & Upgrade Later
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 pb-20 pt-8 sm:px-6">
          <h2 className="mb-8 text-center text-3xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={faq.q} className="glass-card rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform ${
                        isOpen ? 'rotate-180 text-violet-300' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="border-t border-white/5 px-5 py-4 text-sm leading-relaxed text-zinc-400">
                      {faq.a}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} CreatorFlow AI. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-zinc-300">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-zinc-300">
              Terms of Service
            </Link>
            <Link to="/login" className="hover:text-zinc-300">
              Sign In
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
