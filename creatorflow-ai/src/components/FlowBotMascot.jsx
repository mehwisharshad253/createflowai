import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Sparkles, X } from 'lucide-react'

const TIPS_BY_ROUTE = {
  '/': [
    'Oye hoye! 1 product daalo, 6 ads free pao! 🥺✨',
    'Hehe main idher hi betha hoon — Live Demo dekho! 💛',
    'eBay ya Shopify store? Chal saath mil kar grow karein! 🚀',
    'ChatGPT se bore ho gaye? Mujhe click karo magic dekho! 😂',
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
 * Extra-cute glossy golden-yellow rounded-cube cartoon buddy.
 * Supports moods: 'happy' | 'thinking' | 'party' | 'sit' | 'look' | 'sleep'
 */
export function CuteCubeBuddy({
  size = 86,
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
      viewBox="0 0 120 116"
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
        d="M15 24 L17.4 29.2 L22.6 31.6 L17.4 34 L15 39.2 L12.6 34 L7.4 31.6 L12.6 29.2 Z"
        fill="#fde047"
      />
      <path
        className="star-pop-delayed"
        d="M104 20 L106 24 L110 26 L106 28 L104 32 L102 28 L98 26 L102 24 Z"
        fill="#fb923c"
      />

      {/* Floating pink hearts during happy/party/sit moments */}
      {(isParty || isSitting) && (
        <>
          <path
            className="heart-float"
            d="M25 14 C22 10 16 12 18 17 C19.5 20 25 23 25 23 C25 23 30.5 20 32 17 C34 12 28 10 25 14 Z"
            fill="#fb7185"
          />
          <path
            className="heart-float-delayed"
            d="M95 16 C92.5 13 88 14.5 89.5 18.5 C90.7 21 95 23.5 95 23.5 C95 23.5 99.3 21 100.5 18.5 C102 14.5 97.5 13 95 16 Z"
            fill="#f472b6"
          />
        </>
      )}

      {/* Cozy floating zZz while sleeping */}
      {isSleep && (
        <g fill="#fde68a" fontWeight="800" fontFamily="Inter, sans-serif">
          <text x="86" y="24" fontSize="12" className="zzz-float">
            z
          </text>
          <text
            x="96"
            y="14"
            fontSize="15"
            className="zzz-float"
            style={{ animationDelay: '0.7s' }}
          >
            Z
          </text>
        </g>
      )}

      {/* Feet: tucked cute forward when sitting, bouncing under when standing */}
      {isSitting ? (
        <g>
          <ellipse cx="42" cy="98" rx="12" ry="7" fill="#fbbf24" stroke="#5b2606" strokeWidth="3.3" />
          <ellipse cx="78" cy="98" rx="12" ry="7" fill="#fbbf24" stroke="#5b2606" strokeWidth="3.3" />
          <ellipse cx="42" cy="99" rx="5.5" ry="3.2" fill="#fb923c" opacity="0.65" />
          <ellipse cx="78" cy="99" rx="5.5" ry="3.2" fill="#fb923c" opacity="0.65" />
        </g>
      ) : (
        <g>
          <ellipse cx="46" cy="103" rx="10" ry="6.2" fill="#d97706" stroke="#5b2606" strokeWidth="3.2" />
          <ellipse cx="74" cy="103" rx="10" ry="6.2" fill="#d97706" stroke="#5b2606" strokeWidth="3.2" />
        </g>
      )}

      {/* Arms: relaxed cozy lap when sitting, excited open waving arms otherwise */}
      {isSitting ? (
        <g>
          <path
            d="M28 65 Q17 72 23 82 Q28 86 35 79"
            fill="#fde047"
            stroke="#5b2606"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M92 65 Q103 72 97 82 Q92 86 85 79"
            fill="#fde047"
            stroke="#5b2606"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : (
        <>
          <g className={mood === 'thinking' || isSleep ? '' : 'arm-cheer-left'}>
            <path
              d="M28 61 Q13 53 9 43 Q7 37 13 38 Q17 39 18 45 Q15 36 20 37 Q25 39 23 47 Q22 41 27 43 Q29 49 32 55"
              fill="#fde047"
              stroke="#5b2606"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <g className={mood === 'thinking' || isSleep ? '' : 'arm-cheer-right'}>
            <path
              d="M92 61 Q107 53 111 43 Q113 37 107 38 Q103 39 102 45 Q105 36 100 37 Q95 39 97 47 Q98 41 93 43 Q91 49 88 55"
              fill="#fde047"
              stroke="#5b2606"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </>
      )}

      {/* 3D rounded cube outer depth */}
      <rect
        x="23"
        y={isSitting ? 22 : 18}
        width="74"
        height="79"
        rx="28"
        fill={`url(#${sideId})`}
        stroke="#5b2606"
        strokeWidth="4"
      />

      {/* Sunny glossy front face */}
      <rect
        x="28"
        y={isSitting ? 24 : 20}
        width="66"
        height="73"
        rx="24"
        fill={`url(#${frontId})`}
        stroke="#5b2606"
        strokeWidth="3.2"
      />

      {/* Extra glossy candy highlights */}
      <path
        d={isSitting ? 'M41 34 Q56 27 74 33' : 'M41 30 Q56 23 74 29'}
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.8"
        strokeLinecap="round"
        opacity="0.78"
      />
      <ellipse cx="83" cy={isSitting ? 46 : 42} rx="3.6" ry="7.8" fill="#ffffff" opacity="0.7" />
      <circle cx="83" cy={isSitting ? 58 : 54} r="2.7" fill="#ffffff" opacity="0.65" />

      {/* Super cute big expressive eyes */}
      {isSleep ? (
        <g>
          <path
            d="M39 56 Q48 62 57 56"
            fill="none"
            stroke="#5b2606"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M65 56 Q74 62 83 56"
            fill="none"
            stroke="#5b2606"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g className={isLook ? '' : 'mascot-blink'}>
          {/* Left big kawaii eye */}
          <ellipse
            cx="48"
            cy={isSitting ? 55 : 51}
            rx="12.4"
            ry="14.4"
            fill="#ffffff"
            stroke="#5b2606"
            strokeWidth="3"
          />
          <ellipse
            cx={49 + eyeShiftX}
            cy={(isSitting ? 56 : 52) + eyeShiftY}
            rx="6.8"
            ry="8.2"
            fill="#1f1410"
          />
          {/* Triple anime/kawaii eye sparkles */}
          <circle
            cx={46.2 + eyeShiftX}
            cy={(isSitting ? 51.8 : 47.8) + eyeShiftY}
            r="3.1"
            fill="#ffffff"
          />
          <circle
            cx={51.8 + eyeShiftX}
            cy={(isSitting ? 59.5 : 55.5) + eyeShiftY}
            r="1.7"
            fill="#ffffff"
          />
          <circle
            cx={45.2 + eyeShiftX}
            cy={(isSitting ? 57.5 : 53.5) + eyeShiftY}
            r="1.1"
            fill="#fde047"
          />

          {/* Right big kawaii eye */}
          <ellipse
            cx="73"
            cy={isSitting ? 55 : 51}
            rx="12.4"
            ry="14.4"
            fill="#ffffff"
            stroke="#5b2606"
            strokeWidth="3"
          />
          <ellipse
            cx={72 + eyeShiftX}
            cy={(isSitting ? 56 : 52) + eyeShiftY}
            rx="6.8"
            ry="8.2"
            fill="#1f1410"
          />
          <circle
            cx={69.2 + eyeShiftX}
            cy={(isSitting ? 51.8 : 47.8) + eyeShiftY}
            r="3.1"
            fill="#ffffff"
          />
          <circle
            cx={74.8 + eyeShiftX}
            cy={(isSitting ? 59.5 : 55.5) + eyeShiftY}
            r="1.7"
            fill="#ffffff"
          />
          <circle
            cx={68.2 + eyeShiftX}
            cy={(isSitting ? 57.5 : 53.5) + eyeShiftY}
            r="1.1"
            fill="#fde047"
          />
        </g>
      )}

      {/* Extra-cute rosy coral blush with little shine */}
      <ellipse cx="38" cy={isSitting ? 72 : 68} rx="7.2" ry="4" fill="#fb7185" opacity="0.9" />
      <ellipse cx="83" cy={isSitting ? 72 : 68} rx="7.2" ry="4" fill="#fb7185" opacity="0.9" />
      <circle cx="35.5" cy={isSitting ? 70.8 : 66.8} r="1.4" fill="#fff1f2" opacity="0.85" />
      <circle cx="80.5" cy={isSitting ? 70.8 : 66.8} r="1.4" fill="#fff1f2" opacity="0.85" />

      {/* Mouth expression by mood */}
      {isSleep ? (
        <ellipse cx="60.5" cy="76" rx="4.2" ry="3.2" fill="#fb7185" stroke="#5b2606" strokeWidth="2.4" />
      ) : isLook ? (
        <path
          d="M54 71 Q57.5 75.5 60.5 71 Q63.5 75.5 67 71"
          fill="none"
          stroke="#5b2606"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : (
        <g>
          <path
            d={
              isSitting
                ? 'M50 70 Q60.5 72.5 71 70 Q70 86 60.5 86 Q51 86 50 70 Z'
                : 'M49 66 Q60.5 69 72 66 Q71 85 60.5 85 Q50 85 49 66 Z'
            }
            fill="#5b2606"
            stroke="#5b2606"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <rect
            x="56.5"
            y={isSitting ? 71.2 : 67.2}
            width="8"
            height="5.8"
            rx="2"
            fill="#ffffff"
          />
          <path
            d={
              isSitting
                ? 'M54 80 Q60.5 75.5 67 80 Q64.5 85.2 60.5 85.2 Q56.5 85.2 54 80 Z'
                : 'M53 78 Q60.5 73 68 78 Q65 84.2 60.5 84.2 Q56 84.2 53 78 Z'
            }
            fill="#fb7185"
          />
        </g>
      )}
    </svg>
  )
}

function FlowBotMascot() {
  const { pathname } = useLocation()
  const [hidden, setHidden] = useState(false)
  // Keep Flowy mostly in cute front-of-user spots (right side / center-right / left side)
  const [posX, setPosX] = useState(78)
  const [direction, setDirection] = useState(-1)
  const [behavior, setBehavior] = useState('sit') // 'walk' | 'sit' | 'look' | 'sleep' | 'party'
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

  // Gentle auto-hide of initial welcome bubble after 6s
  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(false), 6500)
    return () => clearTimeout(timer)
  }, [])

  // Autonomous cute personality loop: walk -> look around -> sit cozy -> walk -> quick nap -> sit!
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

  // Roam smoothly only during 'walk' behavior (stays nicely visible inside 10%..84%)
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

  // Cute automatic eye glances when looking around or sitting
  useEffect(() => {
    if (hidden || paused || (behavior !== 'look' && behavior !== 'sit')) return
    const glances = [
      { x: 0, y: -1.5 }, // up at user
      { x: -3.2, y: 0.4 }, // peek left
      { x: 3.2, y: 0.4 }, // peek right
      { x: 0, y: 0 }, // center smile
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
              size={86}
              eyeOffset={eyeOffset}
              mood={mood}
              flip={mood === 'walk' ? direction : 1}
            />
          </button>

          <div
            className={`-mt-1.5 h-2.5 rounded-full bg-amber-500/40 blur-[3px] transition-all ${
              mood === 'sit' ? 'w-16 opacity-60' : 'mascot-shadow w-14'
            }`}
          />
        </div>
      </div>
    </div>
  )
}

export default FlowBotMascot
