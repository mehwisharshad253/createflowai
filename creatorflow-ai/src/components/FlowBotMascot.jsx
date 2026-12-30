import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Sparkles, X } from 'lucide-react'

const TIPS_BY_ROUTE = {
  '/': [
    'Oye hoye! 1 product daalo, 6 ads free pao! 🥺✨',
    'Hehe main idher hi hoon — Live Demo dekho! 💛',
    'eBay ya Shopify store? Chal saath mil kar grow karein! 🚀',
    'Scroll neeche karo, poori site magic dikhayegi! ✨',
  ],
  '/dashboard': [
    'Shabash seller ji! Aaj kya launch karna hai? 💖',
    'Thoda pani pi lo ☕ phir 1 Campaign Kit banate hain!',
    'Ctrl + K dabao — super speed mein jump karo! ⚡',
  ],
  '/campaign-kit': [
    'Product name likho… main 6 cute ads paka doon! 🍳',
    'Brand Voice ON rakho, full swag mein likhunga! 😎',
    'Ek click mein poora pack ready! 🎉',
  ],
  '/pipeline': [
    'Cards ko Posted par phenk ke party karo! 🥳',
    'Calendar view mein dates set karo boss! 📅',
  ],
  '/brand-voice': [
    'eBay Seller preset dabao — 1 second setup! ⚡',
    'Roman Urdu ya English — dono meri favorite hain! 💛',
  ],
  default: [
    'Hehe mujhe dekh rahe ho? Click karo na! 🥺',
    'Aaj 1 post pakka — main saath hoon! ✨',
    'Cute lag raha hoon na? Sales bhi cute aayengi! 💰',
  ],
}

const IDLE_MOMENTS = [
  'Hehe dekh raha hoon… 👀',
  '1 kit bana lo na pls 🥺',
  'Pani pi lo cutie! 💧',
  'Full vibes! 💛✨',
  'Sales aa rahi hain! 🚀',
]

/**
 * Pure floating glossy golden-yellow cube buddy — closed cute mouth, no arms or feet!
 * Supports moods: 'happy' | 'thinking' | 'party' | 'sit' | 'look' | 'sleep'
 */
export function CuteCubeBuddy({
  size = 82,
  eyeOffset = { x: 0, y: 0 },
  mood = 'happy',
  flip = 1,
}) {
  const uid = useId().replace(/:/g, '')
  const frontId = `buddyFront-${uid}`
  const sideId = `buddySide-${uid}`

  const isSitting = mood === 'sit'
  const isSleep = mood === 'sleep'
  const isParty = mood === 'party'
  const isLook = mood === 'look'

  const eyeShiftX = Math.max(-4.2, Math.min(4.2, eyeOffset.x))
  const eyeShiftY = Math.max(-3.6, Math.min(3.6, eyeOffset.y))

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 112 108"
      className="drop-shadow-[0_12px_24px_rgba(245,158,11,0.48)]"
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

      {/* Ambient tiny floating sparkles */}
      <path
        className="star-pop"
        d="M12 22 L14.4 27.2 L19.6 29.6 L14.4 32 L12 37.2 L9.6 32 L4.4 29.6 L9.6 27.2 Z"
        fill="#fde047"
      />
      <path
        className="star-pop-delayed"
        d="M99 18 L101 22 L105 24 L101 26 L99 30 L97 26 L93 24 L97 22 Z"
        fill="#fb923c"
      />

      {/* Floating pink hearts during party / chill sit moments */}
      {(isParty || isSitting) && (
        <>
          <path
            className="heart-float"
            d="M22 14 C19 10 13 12 15 17 C16.5 20 22 23 22 23 C22 23 27.5 20 29 17 C31 12 25 10 22 14 Z"
            fill="#fb7185"
          />
          <path
            className="heart-float-delayed"
            d="M90 15 C87.5 12 83 13.5 84.5 17.5 C85.7 20 90 22.5 90 22.5 C90 22.5 94.3 20 95.5 17.5 C97 13.5 92.5 12 90 15 Z"
            fill="#f472b6"
          />
        </>
      )}

      {/* Cozy floating zZz while sleeping */}
      {isSleep && (
        <g fill="#fde68a" fontWeight="800" fontFamily="Inter, sans-serif">
          <text x="82" y="22" fontSize="12" className="zzz-float">
            z
          </text>
          <text
            x="92"
            y="12"
            fontSize="15"
            className="zzz-float"
            style={{ animationDelay: '0.7s' }}
          >
            Z
          </text>
        </g>
      )}

      {/* 3D rounded cube outer depth (pure floating body — no arms or feet) */}
      <rect
        x="18"
        y={isSitting ? 22 : 16}
        width="76"
        height="78"
        rx="29"
        fill={`url(#${sideId})`}
        stroke="#5b2606"
        strokeWidth="4"
      />

      {/* Sunny glossy front face */}
      <rect
        x="23"
        y={isSitting ? 24 : 18}
        width="68"
        height="72"
        rx="25"
        fill={`url(#${frontId})`}
        stroke="#5b2606"
        strokeWidth="3.2"
      />

      {/* Glossy jelly highlights */}
      <path
        d={isSitting ? 'M36 34 Q52 27 70 33' : 'M36 28 Q52 21 70 27'}
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.8"
        strokeLinecap="round"
        opacity="0.78"
      />
      <ellipse cx="80" cy={isSitting ? 46 : 40} rx="3.6" ry="7.8" fill="#ffffff" opacity="0.7" />
      <circle cx="80" cy={isSitting ? 58 : 52} r="2.7" fill="#ffffff" opacity="0.65" />

      {/* Big sparkling kawaii eyes */}
      {isSleep ? (
        <g>
          <path
            d="M35 56 Q44 62 53 56"
            fill="none"
            stroke="#5b2606"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M61 56 Q70 62 79 56"
            fill="none"
            stroke="#5b2606"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g className={isLook ? '' : 'mascot-blink'}>
          {/* Left big eye */}
          <ellipse
            cx="44"
            cy={isSitting ? 56 : 50}
            rx="12.6"
            ry="14.6"
            fill="#ffffff"
            stroke="#5b2606"
            strokeWidth="3"
          />
          <ellipse
            cx={45 + eyeShiftX}
            cy={(isSitting ? 57 : 51) + eyeShiftY}
            rx="7"
            ry="8.4"
            fill="#1f1410"
          />
          <circle
            cx={42.2 + eyeShiftX}
            cy={(isSitting ? 52.8 : 46.8) + eyeShiftY}
            r="3.2"
            fill="#ffffff"
          />
          <circle
            cx={47.8 + eyeShiftX}
            cy={(isSitting ? 60.5 : 54.5) + eyeShiftY}
            r="1.7"
            fill="#ffffff"
          />
          <circle
            cx={41.2 + eyeShiftX}
            cy={(isSitting ? 58.5 : 52.5) + eyeShiftY}
            r="1.1"
            fill="#fde047"
          />

          {/* Right big eye */}
          <ellipse
            cx="70"
            cy={isSitting ? 56 : 50}
            rx="12.6"
            ry="14.6"
            fill="#ffffff"
            stroke="#5b2606"
            strokeWidth="3"
          />
          <ellipse
            cx={69 + eyeShiftX}
            cy={(isSitting ? 57 : 51) + eyeShiftY}
            rx="7"
            ry="8.4"
            fill="#1f1410"
          />
          <circle
            cx={66.2 + eyeShiftX}
            cy={(isSitting ? 52.8 : 46.8) + eyeShiftY}
            r="3.2"
            fill="#ffffff"
          />
          <circle
            cx={71.8 + eyeShiftX}
            cy={(isSitting ? 60.5 : 54.5) + eyeShiftY}
            r="1.7"
            fill="#ffffff"
          />
          <circle
            cx={65.2 + eyeShiftX}
            cy={(isSitting ? 58.5 : 52.5) + eyeShiftY}
            r="1.1"
            fill="#fde047"
          />
        </g>
      )}

      {/* Extra-cute rosy coral blush with little shine */}
      <ellipse cx="34" cy={isSitting ? 73 : 67} rx="7.2" ry="4" fill="#fb7185" opacity="0.9" />
      <ellipse cx="80" cy={isSitting ? 73 : 67} rx="7.2" ry="4" fill="#fb7185" opacity="0.9" />
      <circle cx="31.5" cy={isSitting ? 71.8 : 65.8} r="1.4" fill="#fff1f2" opacity="0.85" />
      <circle cx="77.5" cy={isSitting ? 71.8 : 65.8} r="1.4" fill="#fff1f2" opacity="0.85" />

      {/* Always closed cute smile */}
      {isSleep ? (
        <path
          d="M52 74 Q57 78 62 74"
          fill="none"
          stroke="#5b2606"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : isLook ? (
        <path
          d="M50 71 Q53.5 75.5 57 71 Q60.5 75.5 64 71"
          fill="none"
          stroke="#5b2606"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : isParty ? (
        <path
          d="M49 69 Q57 78 65 69"
          fill="none"
          stroke="#5b2606"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      ) : (
        <path
          d={isSitting ? 'M51 74 Q57 79.5 63 74' : 'M50 69 Q57 75.5 64 69'}
          fill="none"
          stroke="#5b2606"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}

function FlowBotMascot() {
  const { pathname } = useLocation()
  const [hidden, setHidden] = useState(false)
  const [posX, setPosX] = useState(78)
  const [direction, setDirection] = useState(-1)
  const [behavior, setBehavior] = useState('sit')
  const [paused, setPaused] = useState(false)
  const [showBubble, setShowBubble] = useState(true)
  const [bubbleText, setBubbleText] = useState('')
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
  const displayTip = bubbleText || tips[tipIndex % tips.length]

  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(false), 6500)
    return () => clearTimeout(timer)
  }, [])

  // Autonomous cute personality loop: walk -> look -> sit cozy -> walk -> quick nap -> sit
  useEffect(() => {
    if (hidden) return
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const cycle = [
      { next: 'walk', duration: 4600 },
      { next: 'look', duration: 3400 },
      { next: 'sit', duration: 5800 },
      { next: 'walk', duration: 4000 },
      { next: 'sleep', duration: 4000 },
      { next: 'sit', duration: 4800 },
    ]
    let timeoutId
    let momentHideId

    const advance = () => {
      if (pausedRef.current || behaviorRef.current === 'party') {
        timeoutId = setTimeout(advance, 1200)
        return
      }
      const pick = cycle[stepRef.current % cycle.length]
      stepRef.current += 1
      setBehavior(pick.next)

      if (pick.next === 'look' || (pick.next === 'sit' && Math.random() > 0.35)) {
        const msg = IDLE_MOMENTS[Math.floor(Math.random() * IDLE_MOMENTS.length)]
        setBubbleText(msg)
        setShowBubble(true)
        clearTimeout(momentHideId)
        momentHideId = setTimeout(() => setShowBubble(false), 3200)
      }

      timeoutId = setTimeout(advance, pick.duration)
    }

    timeoutId = setTimeout(advance, 4200)
    return () => {
      clearTimeout(timeoutId)
      clearTimeout(momentHideId)
    }
  }, [hidden])

  // Gentle float-roam left <-> right inside visible zone (10%..83%)
  useEffect(() => {
    if (hidden || paused || behavior !== 'walk') return
    const interval = setInterval(() => {
      setPosX((prev) => {
        const minX = 10
        const maxX = 83
        const next = prev + direction * 0.28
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
    }, 950)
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
    setBubbleText('')
    setTipIndex((i) => (i + 1) % tips.length)
    setShowBubble(true)
    setBehavior('party')
    setTimeout(() => setBehavior('sit'), 1400)
  }

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => {
          setHidden(false)
          setBehavior('sit')
          setShowBubble(true)
        }}
        title="Call Flowy back"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-[#1a1520]/90 px-3 py-1.5 text-[11px] font-semibold text-amber-200 shadow-lg backdrop-blur transition-transform hover:scale-105"
      >
        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
        Flowy
      </button>
    )
  }

  const nearRightEdge = posX > 62
  const nearLeftEdge = posX < 20
  const eyeOffset = paused || behavior === 'walk' || behavior === 'party' ? cursorEye : autoEye
  const mood = paused && behavior === 'sleep' ? 'look' : behavior

  const motionClass =
    mood === 'party'
      ? 'mascot-hop'
      : mood === 'sit'
        ? 'mascot-breathe'
        : mood === 'look'
          ? 'mascot-tilt'
          : mood === 'sleep'
            ? 'mascot-breathe'
            : paused
              ? 'mascot-wiggle'
              : 'mascot-bob'

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-3 z-40"
      aria-label="Flowy cute cartoon buddy"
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
            className={`mascot-bubble relative mb-1.5 w-52 rounded-2xl border-2 border-amber-400/70 bg-[#1c1624]/95 px-3.5 py-2 text-[11px] leading-snug text-amber-50 shadow-xl shadow-amber-950/60 backdrop-blur-md ${
              nearRightEdge ? '-translate-x-12' : nearLeftEdge ? 'translate-x-12' : ''
            }`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setShowBubble(false)
              }}
              aria-label="Close bubble"
              className="absolute right-1.5 top-1.5 rounded-full p-0.5 text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
            <p className="pr-4 font-semibold">{displayTip}</p>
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
            aria-label="Play with Flowy"
            className={`cursor-pointer focus:outline-none ${motionClass}`}
          >
            <CuteCubeBuddy
              size={82}
              eyeOffset={eyeOffset}
              mood={mood}
              flip={mood === 'walk' ? direction : 1}
            />
          </button>

          <div
            className={`-mt-1 h-2.5 rounded-full bg-amber-500/40 blur-[3px] transition-all ${
              mood === 'sit' ? 'w-14 opacity-60' : 'mascot-shadow w-12'
            }`}
          />
        </div>
      </div>
    </div>
  )
}

export default FlowBotMascot
