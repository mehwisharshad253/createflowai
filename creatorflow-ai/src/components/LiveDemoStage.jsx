import { useEffect, useState } from 'react'
import { Sparkles, Zap, CheckCircle2, ArrowRight, Flame, ShoppingBag } from 'lucide-react'
import { CuteCubeBuddy } from './FlowBotMascot'

const DEMOS = [
  {
    id: 'earbuds',
    chip: '🎧 Earbuds Ad',
    prompt: 'Wireless Earbuds (jo roz kho jati hain 😂)',
    titles: [
      'Stop buying $200 earbuds — yeh $19 wali sunao!',
      'Gym + Calls + 40hr battery (no more tangles!)',
    ],
    thumbs: ['NO MORE WIRES', '40H BATTERY', 'HOT FIND'],
    script: '[0:00] "Bhai subah phir ek earbud ghaib thi?!" → [0:06] "Mag-case lock + loud bass…"',
    caption: 'Lost 1 earbud? Tag that friend! 👇 #eBayFinds #ShopifyStore',
    pipelineTitle: 'Earbuds Launch Kit',
  },
  {
    id: 'mug',
    chip: '☕ Funny Mug',
    prompt: 'Self-Stirring Coffee Mug for sleepy sellers',
    titles: [
      'Chammach dhoondne ki aadat khatam — press 1 button!',
      'Best gift for developers & eBay hustlers ☕',
    ],
    thumbs: ['LAZY GENIUS', '1-CLICK MIX', 'VIRAL GIFT'],
    script: '[0:00] "Neend mein coffee mix karte gir gayi?" → [0:05] "Button dabao, boom vortex!"',
    caption: 'Tag a sleepy friend who needs this TODAY! ☕ #TikTokMadeMeBuyIt',
    pipelineTitle: 'Coffee Mug Reel Ad',
  },
  {
    id: 'jacket',
    chip: '🧥 eBay Flip',
    prompt: 'Vintage Thrift Jacket ($5 → $45 eBay Flip)',
    titles: [
      'I turned a $5 thrift find into a $45 eBay sale!',
      'Resellers: check THIS tag before walking out 👀',
    ],
    thumbs: ['$5 → $45 FLIP', 'CHECK THIS TAG', 'EBAY GOLD'],
    script: '[0:00] "Log is jacket ko chhor gaye… maine $5 mein utha li!" → [0:08] "Sold in 2 days!"',
    caption: 'Would you keep or flip this? Comment below! 💰 #eBayReseller',
    pipelineTitle: 'Jacket Flip Campaign',
  },
]

const PIPELINE_STAGES = ['Idea', 'Drafting', 'Ready', 'Posted']

function LiveDemoStage() {
  const [demoIndex, setDemoIndex] = useState(0)
  const [typedLen, setTypedLen] = useState(0)
  // phase: 'typing' | 'working' | 'done'
  const [phase, setPhase] = useState('typing')
  const [visibleCards, setVisibleCards] = useState(0)
  const [pipelineStage, setPipelineStage] = useState(0)

  const demo = DEMOS[demoIndex]

  useEffect(() => {
    const prompt = demo.prompt
    const timers = []

    // Typewriter effect
    const stepMs = 38
    for (let i = 1; i <= prompt.length; i += 1) {
      timers.push(setTimeout(() => setTypedLen(i), i * stepMs))
    }

    const afterType = prompt.length * stepMs + 280
    timers.push(
      setTimeout(() => {
        setPhase('working')
        setPipelineStage(1)
      }, afterType)
    )

    // Pop output cards one by one like live AI work
    timers.push(setTimeout(() => setVisibleCards(1), afterType + 550))
    timers.push(
      setTimeout(() => {
        setVisibleCards(2)
        setPipelineStage(2)
      }, afterType + 1000)
    )
    timers.push(
      setTimeout(() => {
        setVisibleCards(3)
        setPhase('done')
      }, afterType + 1450)
    )
    timers.push(setTimeout(() => setPipelineStage(3), afterType + 2100))

    // Auto-advance to the next funny demo
    timers.push(
      setTimeout(() => {
        setDemoIndex((prev) => (prev + 1) % DEMOS.length)
        setTypedLen(0)
        setPhase('typing')
        setVisibleCards(0)
        setPipelineStage(0)
      }, afterType + 5200)
    )

    return () => timers.forEach(clearTimeout)
  }, [demoIndex, demo.prompt])

  const selectDemo = (idx) => {
    setDemoIndex(idx)
    setTypedLen(0)
    setPhase('typing')
    setVisibleCards(0)
    setPipelineStage(0)
  }

  const buddyStatus =
    phase === 'typing'
      ? 'Prompt sun raha hoon… 👂'
      : phase === 'working'
        ? '6 assets paka raha hoon… 🔥'
        : 'BOOM! Ready to sell! 🎉'

  const buddyMood = phase === 'done' ? 'party' : phase === 'working' ? 'thinking' : 'happy'

  return (
    <div className="animate-fade-up mx-auto mt-14 max-w-5xl rounded-3xl border border-amber-400/25 bg-[#0d0d17]/92 p-2.5 shadow-2xl shadow-violet-950/75 backdrop-blur-xl">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2 text-[11px] font-medium text-zinc-400">
            live-demo / funny-seller-studio
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {DEMOS.map((d, idx) => (
            <button
              key={d.id}
              type="button"
              onClick={() => selectDemo(idx)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-all ${
                idx === demoIndex
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-zinc-950 shadow'
                  : 'border border-white/10 bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              {d.chip}
            </button>
          ))}
        </div>
      </div>

      {/* Stage Body */}
      <div className="grid gap-4 p-4 text-left lg:grid-cols-12">
        {/* Left: Cute Buddy + Auto-Typing Input */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-b from-[#171429] to-[#11101d] p-4 lg:col-span-5">
          <div className="flex items-center gap-3">
            <div className={phase === 'done' ? 'mascot-hop' : 'mascot-bob'}>
              <CuteCubeBuddy
                size={68}
                mood={buddyMood}
                eyeOffset={
                  phase === 'typing'
                    ? { x: 2.5, y: 1.5 }
                    : phase === 'working'
                      ? { x: -2, y: -1 }
                      : { x: 0, y: 0 }
                }
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                <Zap className="h-2.5 w-2.5" />
                {buddyStatus}
              </span>
              <p className="mt-1.5 text-xs font-medium text-zinc-300">
                Watch Flowy work live — zero typing!
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              <ShoppingBag className="h-3 w-3 text-violet-400" />
              Product / Listing Idea
            </label>
            <div className="min-h-[48px] rounded-xl border border-violet-500/40 bg-[#090912] px-3 py-2.5 text-xs font-medium text-white shadow-inner">
              <span>{demo.prompt.slice(0, typedLen)}</span>
              <span className="typing-caret" />
            </div>
          </div>

          {/* Animated Pipeline Tracker */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-semibold text-zinc-400">{demo.pipelineTitle}</span>
              <span className="text-emerald-300">
                {PIPELINE_STAGES[pipelineStage]}
                {pipelineStage === 3 ? ' ✅' : '…'}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {PIPELINE_STAGES.map((label, idx) => {
                const active = idx <= pipelineStage
                return (
                  <div key={label} className="space-y-1">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        active
                          ? idx === 3
                            ? 'bg-emerald-400'
                            : 'bg-gradient-to-r from-amber-400 to-fuchsia-500'
                          : 'bg-white/10'
                      }`}
                    />
                    <p
                      className={`text-center text-[9px] font-medium ${
                        active ? 'text-white' : 'text-zinc-500'
                      }`}
                    >
                      {label}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right: Popping AI Output Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {visibleCards >= 1 ? (
            <div className="card-pop-in rounded-2xl border border-violet-500/35 bg-[#121222] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-violet-300">✨ Buyer Titles</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-bold text-emerald-300">
                  94/100
                </span>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-200">
                {demo.titles.map((t, i) => (
                  <li key={i} className="leading-snug">
                    {i + 1}. {t}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex min-h-[118px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] text-xs text-zinc-500">
              <Sparkles className="mr-1.5 h-3.5 w-3.5 animate-pulse text-amber-300" />
              Waiting for Flowy…
            </div>
          )}

          {visibleCards >= 2 ? (
            <div className="card-pop-in rounded-2xl border border-amber-400/35 bg-[#121222] p-4">
              <span className="text-[11px] font-bold text-amber-300">🔥 Thumbnail Stickers</span>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {demo.thumbs.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-amber-400/40 bg-amber-400/15 px-2.5 py-1 text-[10px] font-extrabold text-amber-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex min-h-[118px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] text-xs text-zinc-500">
              <Flame className="mr-1.5 h-3.5 w-3.5 text-zinc-600" />
              Thumbnail text next…
            </div>
          )}

          {visibleCards >= 3 ? (
            <div className="card-pop-in rounded-2xl border border-fuchsia-500/35 bg-[#121222] p-4 sm:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-fuchsia-300">
                  🎬 60s Reel Script + Caption
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Saved to Calendar
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-200">{demo.script}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1.5 text-[11px] text-amber-200">
                <ArrowRight className="h-3 w-3 text-fuchsia-400" />
                {demo.caption}
              </p>
            </div>
          ) : (
            <div className="flex min-h-[96px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] text-xs text-zinc-500 sm:col-span-2">
              Script &amp; Instagram caption cooking…
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LiveDemoStage
