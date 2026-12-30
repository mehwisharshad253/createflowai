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
  Store,
  TrendingUp,
  Zap,
  Mail,
  Users,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { SITE_CONFIG } from '../config/site'
import Reveal from '../components/Reveal'

const highlights = [
  {
    icon: Mic2,
    title: 'Store Brand Voice Memory',
    desc: 'Save your eBay/Shopify store niche, audience, language (English, Roman Urdu, Urdu), and CTA once. Every post matches your store automatically.',
    accent: 'bg-violet-500/15 text-violet-300 border-violet-500/25',
  },
  {
    icon: Rocket,
    title: '1-Click Product Launch Kit',
    desc: 'Enter one product or seller topic — get 5 buyer-focused titles, thumbnail text, a 60s ad script, Instagram caption, X thread, and LinkedIn post.',
    accent: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/25',
  },
  {
    icon: KanbanSquare,
    title: 'Seller Pipeline & Calendar',
    desc: 'Organize product promos from Idea → Drafting → Ready → Posted on a Kanban board or monthly calendar so your store stays active daily.',
    accent: 'bg-sky-500/15 text-sky-300 border-sky-500/25',
  },
]

const marqueeItems = [
  'eBay Stores',
  'Shopify Brands',
  'TikTok Shop',
  'Instagram Reels',
  'YouTube Shorts',
  'Etsy Sellers',
  'Amazon FBA',
  'LinkedIn Growth',
  'Roman Urdu Ads',
  '1-Click Launch Kits',
]

const comparison = [
  ['Remembers your store niche, tone & CTA', false, true],
  ['1-click 6-asset Product Launch Kit', false, true],
  ['English & Roman Urdu seller content mode', false, true],
  ['Kanban Pipeline + Monthly Promo Calendar', false, true],
  ['Automatic AI fallback on API spikes', false, true],
  ['Readiness Score (Hook, CTA, Speak time)', false, true],
  ['Searchable MongoDB library for listings & ads', false, true],
]

const useCases = [
  {
    icon: ShoppingBag,
    title: 'eBay Resellers & Stores',
    desc: 'Turn sourcing finds into SEO-friendly angles, short promo scripts, and daily posts that bring more views and clicks.',
  },
  {
    icon: Store,
    title: 'Shopify & Dropshipping Brands',
    desc: 'Go from product idea to a complete Reel script, caption, hashtag set, and social launch pack in under 30 seconds.',
  },
  {
    icon: TrendingUp,
    title: 'E-commerce Freelancers & VAs',
    desc: 'Manage multiple seller clients using saved Brand Voice profiles, ready-to-post kits, and scheduled promo calendars.',
  },
]

const faqs = [
  {
    q: 'Why use CreatorFlow AI instead of ChatGPT for my eBay or Shopify store?',
    a: 'ChatGPT forces you to re-explain your store, buyers, and format every single time. CreatorFlow AI remembers your Store Brand Voice permanently, turns 1 product into 6 structured launch assets in one click, scores hook/CTA readiness, and tracks promos on a Pipeline & Calendar.',
  },
  {
    q: 'Does it work for both English and Roman Urdu seller audiences?',
    a: 'Yes! Set your Brand Voice language to English, Roman Urdu, Urdu, or English + Roman Urdu, and every generated kit and caption follows that exact language.',
  },
  {
    q: 'Can I start for free?',
    a: 'Yes. The Free Plan includes 15 AI generations per month, Store Brand Voice memory, 1-Click Campaign Kits, the Pipeline board, and the Monthly Calendar — no credit card required.',
  },
  {
    q: 'How can I get help or join other sellers?',
    a: `Email us anytime at ${SITE_CONFIG.supportEmail} or join our Seller Community using the link in the footer below.`,
  },
]

function Landing() {
  const { user, loading } = useAuth()
  const [openFaq, setOpenFaq] = useState(0)

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      {/* Ambient floating aurora orbs + subtle grid */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="bg-grid-subtle absolute inset-0" />
        <div className="aurora-orb -top-24 left-[12%] h-[420px] w-[420px] bg-violet-600/60" />
        <div className="aurora-orb aurora-orb-delayed top-[18%] right-[8%] h-[380px] w-[380px] bg-fuchsia-600/45" />
        <div className="aurora-orb bottom-[8%] left-[35%] h-[320px] w-[320px] bg-indigo-600/35" />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#09090f]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-500 to-indigo-500 text-base font-extrabold text-white shadow-lg shadow-violet-600/40">
              C
            </div>
            <span className="text-base font-bold tracking-tight">
              CreatorFlow <span className="gradient-text">AI</span>
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-medium text-zinc-400 md:flex">
            <a href="#features" className="transition-colors hover:text-white">
              Features
            </a>
            <a href="#compare" className="transition-colors hover:text-white">
              Why Us
            </a>
            <a href="#pricing" className="transition-colors hover:text-white">
              Pricing
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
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
        <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-24">
          {/* Floating mini sparkle chips on desktop */}
          <div className="animate-float pointer-events-none absolute left-6 top-28 hidden items-center gap-2 rounded-2xl border border-violet-500/30 bg-[#121222]/85 px-3.5 py-2 text-xs text-violet-200 shadow-lg backdrop-blur lg:flex">
            <Star className="h-3.5 w-3.5 text-amber-300" />
            6 Assets / Click
          </div>
          <div className="animate-float-slow pointer-events-none absolute right-6 top-40 hidden items-center gap-2 rounded-2xl border border-emerald-500/30 bg-[#121222]/85 px-3.5 py-2 text-xs text-emerald-200 shadow-lg backdrop-blur lg:flex">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
            No Card Needed
          </div>

          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-200 shadow-lg shadow-violet-950/40">
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-fuchsia-300" />
            Built for eBay, Shopify &amp; E-commerce Sellers
          </div>

          <h1
            className="animate-fade-up mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl"
            style={{ animationDelay: '90ms' }}
          >
            Turn 1 product into a{' '}
            <span className="gradient-text">full promo campaign</span> in one click.
          </h1>

          <p
            className="animate-fade-up mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            Save your store&apos;s Brand Voice once, generate buyer-ready titles, ad scripts,
            captions, and threads in seconds, and schedule every product launch on your calendar.
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: '240ms' }}
          >
            <Link
              to="/register"
              className="btn-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
            >
              Create Free Workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-zinc-200 transition-all hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-white/10"
            >
              Try Live Demo
            </Link>
          </div>

          {/* Interactive Floating Product Preview Window */}
          <div
            className="animate-fade-up animate-float-slow mx-auto mt-14 max-w-5xl rounded-2xl border border-violet-500/30 bg-[#0d0d16]/90 p-2 shadow-2xl shadow-violet-950/70 backdrop-blur-xl"
            style={{ animationDelay: '320ms' }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-[11px] text-zinc-500">creatorflow-ai / campaign-kit</span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400" />
                <Zap className="h-2.5 w-2.5" /> Gemini Live
              </span>
            </div>

            <div className="grid gap-3 p-4 text-left md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-[#12121f] p-4 transition-colors hover:border-violet-500/40">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-violet-300">5 Viral Titles</span>
                  <span className="rounded bg-fuchsia-500/20 px-1.5 py-0.5 text-[9px] text-fuchsia-200">
                    eBay Seller
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-200">
                  1. Stop losing eBay clicks — fix your first 4 title words!
                  <br />
                  2. How to launch your next Shopify product in 10 minutes
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#12121f] p-4 transition-colors hover:border-amber-500/40">
                <span className="text-[11px] font-semibold text-amber-300">Thumbnail Text</span>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {['SELL FASTER', 'SEO SECRET', 'HOT PRODUCT'].map((t) => (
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

              <div className="rounded-xl border border-white/10 bg-[#12121f] p-4 transition-colors hover:border-sky-500/40">
                <span className="text-[11px] font-semibold text-sky-300">Pipeline &amp; Calendar</span>
                <div className="mt-2.5 space-y-1.5 text-[10px]">
                  <div className="flex items-center justify-between rounded-md bg-violet-500/15 px-2 py-1 text-violet-200">
                    <span>Launch Kit: eBay SEO Guide</span>
                    <span>Ready</span>
                  </div>
                  <div className="flex items-center justify-between rounded-md bg-emerald-500/15 px-2 py-1 text-emerald-200">
                    <span>Shopify Ad Script (60s)</span>
                    <span>Posted</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {[
              [FileText, 'Content Generator'],
              [Video, 'Script Generator'],
              [MessageSquareText, 'Caption Generator'],
              [Repeat2, 'Content Repurposer'],
            ].map(([Icon, name]) => (
              <span
                key={name}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-violet-500/40 hover:text-white"
              >
                <Icon className="h-3.5 w-3.5 text-violet-400" />
                {name}
              </span>
            ))}
          </div>
        </section>

        {/* Infinite Marquee Strip */}
        <section className="overflow-hidden border-y border-white/10 bg-white/[0.02] py-4">
          <div className="marquee-track flex items-center gap-10">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-widest text-zinc-400"
              >
                <Sparkles className="h-3 w-3 text-fuchsia-400" />
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* Highlights */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Reveal>
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-white">Everything online sellers actually need</h2>
              <p className="mt-2 text-sm text-zinc-400">
                Built to turn products into daily traffic — not just another blank chat box.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {highlights.map(({ icon: Icon, title, desc, accent }, idx) => (
              <Reveal key={title} delay={idx * 110}>
                <div className="glass-card glass-card-hover h-full rounded-2xl p-6">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section id="compare" className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <Reveal>
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-white">Why CreatorFlow AI over raw chat?</h2>
              <p className="mt-2 text-sm text-zinc-400">
                Save 45+ minutes per post with structured workflows built for publishing.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="glass-card overflow-hidden rounded-2xl">
              <div className="grid grid-cols-12 border-b border-white/10 bg-white/[0.03] px-5 py-3.5 text-xs font-semibold uppercase tracking-wide">
                <div className="col-span-6 text-zinc-400">Capability</div>
                <div className="col-span-3 text-center text-zinc-400">Blank ChatGPT</div>
                <div className="col-span-3 text-center text-violet-300">CreatorFlow AI</div>
              </div>
              <div className="divide-y divide-white/5">
                {comparison.map(([feature, rawHas, cfHas]) => (
                  <div
                    key={feature}
                    className="grid grid-cols-12 items-center px-5 py-3.5 text-sm transition-colors hover:bg-white/[0.02]"
                  >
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
          </Reveal>
        </section>

        {/* Use Cases */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-5 md:grid-cols-3">
            {useCases.map(({ icon: Icon, title, desc }, idx) => (
              <Reveal key={title} delay={idx * 100}>
                <div className="glass-card glass-card-hover h-full rounded-2xl p-6">
                  <Icon className="h-6 w-6 text-fuchsia-400" />
                  <h3 className="mt-3 text-base font-semibold text-white">{title}</h3>
                  <p className="mt-1.5 text-sm text-zinc-400">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <Reveal>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white">Simple, transparent pricing</h2>
              <p className="mt-2 text-sm text-zinc-400">
                Start free and upgrade when your content workflow grows.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal delay={60}>
              <div className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-2xl p-7">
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
                  className="mt-7 inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Get Started Free
                </Link>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-2xl border border-violet-500/45 bg-gradient-to-br from-violet-600/20 via-[#141422] to-fuchsia-600/15 p-7 shadow-xl shadow-violet-950/50">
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
                  Start Free &amp; Upgrade Later
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-4 pb-24 pt-8 sm:px-6">
          <Reveal>
            <h2 className="mb-8 text-center text-3xl font-bold text-white">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <Reveal key={faq.q} delay={idx * 70}>
                  <div className="glass-card rounded-2xl transition-colors hover:border-violet-500/30">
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
                </Reveal>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#09090f]/80 py-10 pb-24 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-white">
                CreatorFlow <span className="gradient-text">AI</span>
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                AI Content &amp; Product Launch Workspace for eBay, Shopify &amp; E-commerce Sellers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.supportMailto}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-zinc-200 transition-colors hover:border-violet-500/40 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-violet-400" />
                {SITE_CONFIG.supportEmail}
              </a>
              <a
                href={SITE_CONFIG.communityHref}
                target={SITE_CONFIG.communityUrl ? '_blank' : undefined}
                rel={SITE_CONFIG.communityUrl ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-500/20"
              >
                <Users className="h-3.5 w-3.5" />
                Join {SITE_CONFIG.communityLabel}
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-zinc-500 sm:flex-row">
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
        </div>
      </footer>
    </div>
  )
}

export default Landing
