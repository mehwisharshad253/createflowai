import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Sparkles, X } from 'lucide-react'

const TIPS_BY_ROUTE = {
  '/': [
    'Enter 1 product to generate 6 ready-to-post promo assets.',
    'Try the live demo — no credit card required.',
    'Built for eBay, Shopify, and e-commerce sellers.',
  ],
  '/dashboard': [
    'Press Ctrl + K to jump to any tool or saved item.',
    'Check your 7-day output chart and time-saved metrics.',
    'Open Pipeline to switch between Board and Calendar views.',
  ],
  '/campaign-kit': [
    'Keep Brand Voice ON to match your store tone automatically.',
    'Use Download .txt to export the full launch pack.',
    'Every generated kit is auto-saved to Pipeline → Ready.',
  ],
  '/pipeline': [
    'Switch between Board and Calendar using the top toggle.',
    'Click any card to edit its status or scheduled post date.',
  ],
  '/brand-voice': [
    'Start quickly with the eBay / E-commerce Seller preset.',
    'Save your language and CTA once — applied to every tool.',
  ],
  default: [
    'Click any output card to copy, save, or move to Pipeline.',
    'Check the Readiness Score bar before publishing your post.',
  ],
}

/**
 * Clean, minimal, glossy golden-yellow rounded-cube mascot.
 * No arms, no feet, no hearts/stars clutter — closed soft smile & expressive eyes.
 */
export function CuteCubeBuddy({
  size = 104,
  eyeOffset = { x: 0, y: 0 },
  mood = 'happy',
  flip = 1,
}) {
  const uid = useId().replace(/:/g, '')
  const frontId = `buddyFront-${uid}`
  const sideId = `buddySide-${uid}`

  const isSitting = mood === 'sit'
  const isSleep = mood === 'sleep'
  const isLook = mood === 'look'

  const eyeShiftX = Math.max(-4.2, Math.min(4.2, eyeOffset.x))
  const eyeShiftY = Math.max(-3.6, Math.min(3.6, eyeOffset.y))

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 112 108"
      className="drop-shadow-[0_14px_26px_rgba(245,158,11,0.42)]"
      style={{ transform: `scaleX(${flip})`, transition: 'transform 0.3s ease' }}
    >
      <defs>
        <linearGradient id={frontId} x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="48%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id={sideId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>

      {/* Clean 3D rounded cube body */}
      <rect
        x="16"
        y={isSitting ? 20 : 14}
        width="80"
        height="82"
        rx="30"
        fill={`url(#${sideId})`}
        stroke="#5b2606"
        strokeWidth="4"
      />

      {/* Sunny glossy front face */}
      <rect
        x="21"
        y={isSitting ? 22 : 16}
        width="72"
        height="76"
        rx="26"
        fill={`url(#${frontId})`}
        stroke="#5b2606"
        strokeWidth="3.2"
      />

      {/* Soft glossy highlights */}
      <path
        d={isSitting ? 'M35 33 Q52 25 72 32' : 'M35 27 Q52 19 72 26'}
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.8"
        strokeLinecap="round"
        opacity="0.76"
      />
      <ellipse cx="82" cy={isSitting ? 46 : 40} rx="3.6" ry="8" fill="#ffffff" opacity="0.68" />
      <circle cx="82" cy={isSitting ? 59 : 53} r="2.7" fill="#ffffff" opacity="0.62" />

      {/* Big clean expressive eyes */}
      {isSleep ? (
        <g>
          <path
            d="M34 56 Q44 62 54 56"
            fill="none"
            stroke="#5b2606"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M61 56 Q71 62 81 56"
            fill="none"
            stroke="#5b2606"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g className={isLook ? '' : 'mascot-blink'}>
          {/* Left eye */}
          <ellipse
            cx="43"
            cy={isSitting ? 56 : 50}
            rx="13"
            ry="15"
            fill="#ffffff"
            stroke="#5b2606"
            strokeWidth="3"
          />
          <ellipse
            cx={44 + eyeShiftX}
            cy={(isSitting ? 57 : 51) + eyeShiftY}
            rx="7.1"
            ry="8.6"
            fill="#1f1410"
          />
          <circle
            cx={41.2 + eyeShiftX}
            cy={(isSitting ? 52.8 : 46.8) + eyeShiftY}
            r="3.2"
            fill="#ffffff"
          />
          <circle
            cx={46.8 + eyeShiftX}
            cy={(isSitting ? 60.5 : 54.5) + eyeShiftY}
            r="1.7"
            fill="#ffffff"
          />

          {/* Right eye */}
          <ellipse
            cx="71"
            cy={isSitting ? 56 : 50}
            rx="13"
            ry="15"
            fill="#ffffff"
            stroke="#5b2606"
            strokeWidth="3"
          />
          <ellipse
            cx={70 + eyeShiftX}
            cy={(isSitting ? 57 : 51) + eyeShiftY}
            rx="7.1"
            ry="8.6"
            fill="#1f1410"
          />
          <circle
            cx={67.2 + eyeShiftX}
            cy={(isSitting ? 52.8 : 46.8) + eyeShiftY}
            r="3.2"
            fill="#ffffff"
          />
          <circle
            cx={72.8 + eyeShiftX}
            cy={(isSitting ? 60.5 : 54.5) + eyeShiftY}
            r="1.7"
            fill="#ffffff"
          />
        </g>
      )}

      {/* Subtle rosy cheeks */}
      <ellipse cx="33" cy={isSitting ? 74 : 68} rx="7.2" ry="4" fill="#fb7185" opacity="0.85" />
      <ellipse cx="81" cy={isSitting ? 74 : 68} rx="7.2" ry="4" fill="#fb7185" opacity="0.85" />

      {/* Closed gentle smile */}
      <path
        d={
          isLook
            ? 'M50 72 Q53.5 76 57 72 Q60.5 76 64 72'
            : isSitting || isSleep
              ? 'M51 75 Q57 80 63 75'
              : 'M50 70 Q57 76.5 64 70'
        }
        fill="none"
        stroke="#5b2606"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function FlowBotMascot() {
  const { pathname } = useLocation()
  const [hidden, setHidden] = useState(false)
  const [posX, setPosX] = useState(80)
  const [direction, setDirection] = useState(-1)
  const [behavior, setBehavior] = useState('sit')
  const [paused, setPaused] = useState(false)
  const [showBubble, setShowBubble] = useState(false)
  const [tipIndex, setTipIndex] = useState(0)
  const [cursorEye, setCursorEye] = useState({ x: 0, y: 0 })
  const [autoEye, setAutoEye] = useState({ x: 0, y: 0 })
  const mascotRef = useRef(null)
  const stepRef = useRef(0)
  const pausedRef = useRef(false)
  const behaviorRef = useRef('sit')

  useEffect(() => {
    pausedRef.current = paused
    behaviorRef.current = behavior
  }, [paused, behavior])

  const tips = useMemo(() => TIPS_BY_ROUTE[pathname] || TIPS_BY_ROUTE.default, [pathname])
  const displayTip = tips[tipIndex % tips.length]

  // Calm cute loop: walk -> look around -> sit cozy -> walk -> brief rest -> sit
  useEffect(() => {
    if (hidden) return
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const cycle = [
      { next: 'walk', duration: 4800 },
      { next: 'look', duration: 3600 },
      { next: 'sit', duration: 6000 },
      { next: 'walk', duration: 4200 },
      { next: 'sleep', duration: 3800 },
      { next: 'sit', duration: 5000 },
    ]
    let timeoutId

    const advance = () => {
      if (pausedRef.current || behaviorRef.current === 'party') {
        timeoutId = setTimeout(advance, 1200)
        return
      }
      const pick = cycle[stepRef.current % cycle.length]
      stepRef.current += 1
      setBehavior(pick.next)
      timeoutId = setTimeout(advance, pick.duration)
    }

    timeoutId = setTimeout(advance, 4200)
    return () => clearTimeout(timeoutId)
  }, [hidden])

  // Gentle roam left <-> right inside visible bottom zone
  useEffect(() => {
    if (hidden || paused || behavior !== 'walk') return
    const interval = setInterval(() => {
      setPosX((prev) => {
        const minX = 10
        const maxX = 82
        const next = prev + direction * 0.25
        if (next >= maxX) {
          setDirection(-1)
          return maxX
        }
        if (next <= minX) {
          setDirection(1)
          return minX
        }
        return next
      })
    }, 45)
    return () => clearInterval(interval)
  }, [behavior, direction, hidden, paused])

  // Cute eye glances while sitting / looking
  useEffect(() => {
    if (hidden || paused || (behavior !== 'look' && behavior !== 'sit')) return
    const glances = [
      { x: 0, y: -1.5 },
      { x: -3.2, y: 0.4 },
      { x: 3.2, y: 0.4 },
      { x: 0, y: 0 },
    ]
    let i = 0
    const id = setInterval(() => {
      setAutoEye(glances[i % glances.length])
      i += 1
    }, 1050)
    return () => clearInterval(id)
  }, [behavior, hidden, paused])

  // Cursor-tracking sparkling eyes
  useEffect(() => {
    if (hidden) return
    const handleMove = (e) => {
      const el = mascotRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy) || 1
      const max = 3.8
      setCursorEye({
        x: (dx / dist) * Math.min(max, dist / 40),
        y: (dy / dist) * Math.min(max, dist / 40),
      })
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [hidden])

  const handleMascotClick = () => {
    setTipIndex((i) => (i + 1) % tips.length)
    setShowBubble(true)
    setBehavior('party')
    setTimeout(() => setBehavior('sit'), 1200)
  }

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => {
          setHidden(false)
          setBehavior('sit')
        }}
        title="Show Flowy"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-[#1a1520]/90 px-3 py-1.5 text-[11px] font-semibold text-amber-200 shadow-lg backdrop-blur transition-transform hover:scale-105"
      >
        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
        Flowy
      </button>
    )
  }

  const nearRightEdge = posX > 60
  const nearLeftEdge = posX < 20
  const eyeOffset = paused || behavior === 'walk' || behavior === 'party' ? cursorEye : autoEye
  const mood = paused && behavior === 'sleep' ? 'look' : behavior

  const motionClass =
    mood === 'party'
      ? 'mascot-hop'
      : mood === 'sit' || mood === 'sleep'
        ? 'mascot-breathe'
        : mood === 'look'
          ? 'mascot-tilt'
          : paused
            ? 'mascot-wiggle'
            : 'mascot-bob'

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-3 z-40"
      aria-label="Flowy assistant mascot"
    >
      <div
        ref={mascotRef}
        style={{ left: `${posX}%`, transition: 'left 45ms linear' }}
        onMouseEnter={() => {
          setPaused(true)
          if (behavior === 'sleep') setBehavior('look')
        }}
        onMouseLeave={() => setPaused(false)}
        className="pointer-events-auto absolute bottom-0 flex flex-col items-center select-none"
      >
        {showBubble && (
          <div
            className={`mascot-bubble relative mb-2 w-56 rounded-2xl border border-amber-400/50 bg-[#181524]/95 px-3.5 py-2.5 text-[11px] leading-relaxed text-amber-50 shadow-xl shadow-black/60 backdrop-blur-md ${
              nearRightEdge ? '-translate-x-12' : nearLeftEdge ? 'translate-x-12' : ''
            }`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setShowBubble(false)
              }}
              aria-label="Close tip"
              className="absolute right-1.5 top-1.5 rounded-full p-0.5 text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
            <p className="pr-4 font-medium">{displayTip}</p>
          </div>
        )}

        <div className="group relative flex flex-col items-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setHidden(true)
            }}
            title="Hide Flowy"
            className="absolute -right-1 -top-1 z-10 flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-[#151525] text-zinc-400 opacity-0 transition-opacity hover:text-white group-hover:opacity-100"
          >
            <X className="h-2.5 w-2.5" />
          </button>

          <button
            type="button"
            onClick={handleMascotClick}
            title="Click for a quick tip"
            aria-label="Click Flowy for a quick tip"
            className={`cursor-pointer focus:outline-none ${motionClass}`}
          >
            <CuteCubeBuddy
              size={106}
              eyeOffset={eyeOffset}
              mood={mood}
              flip={mood === 'walk' ? direction : 1}
            />
          </button>

          <div
            className={`-mt-1.5 h-2.5 rounded-full bg-amber-500/35 blur-[4px] transition-all ${
              mood === 'sit' ? 'w-16 opacity-60' : 'mascot-shadow w-14'
            }`}
          />
        </div>
      </div>
    </div>
  )
}

export default FlowBotMascot
