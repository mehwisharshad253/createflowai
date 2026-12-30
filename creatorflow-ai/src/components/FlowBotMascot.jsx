import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Sparkles, X } from 'lucide-react'

const TIPS_BY_ROUTE = {
  '/': [
    'Oye hoye! 1 product daalo, 6 ads free mein pao! 😜',
    'ChatGPT se thak gaye? Mujhe click karo magic dekho! ✨',
    'eBay ya Shopify seller ho? Ye aapke liye bana hai! 🛍️',
    'Try Live Demo dabao — paise nahi lagte! 😂',
  ],
  '/dashboard': [
    'Ctrl + K dabao — rocket ki speed se jump karo! 🚀',
    'Aaj 1 post ready karo, warna streak ro dega! 😭',
    'Chai piyo aur AI ko kaam karne do! ☕',
  ],
  '/campaign-kit': [
    'Product name daalo… main 6 cheezein paka ke deta hoon! 🍳',
    'Brand Voice ON rakho, full swag mein likhunga! 😎',
    'Download .txt dabao aur chill karo! 💾',
  ],
  '/pipeline': [
    'Board ↔ Calendar switch karo, boss feeling aayegi! 📅',
    'Card drag karke "Posted" par phenk do! 🎉',
  ],
  '/brand-voice': [
    'eBay Seller preset dabao — 1 second setup! ⚡',
    'Roman Urdu ya English? Dono ka ustaad hoon! 💪',
  ],
  default: [
    'Mujhe click karo — funny seller tip deta hoon! 😆',
    'Consistency se sales aati hain, aaj 1 kit banao! 💰',
    'No tension, AI yahan kaam kar raha hai! ✨',
  ],
}

/**
 * Shared cute golden rounded-cube cartoon buddy SVG (used both roaming and in the LiveDemoStage).
 */
export function CuteCubeBuddy({
  size = 82,
  eyeOffset = { x: 0, y: 0 },
  mood = 'happy', // 'happy' | 'thinking' | 'party'
  flip = 1,
}) {
  const mouthOpen = mood === 'party' || mood === 'happy'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 116 112"
      className="drop-shadow-[0_12px_22px_rgba(245,158,11,0.45)]"
      style={{ transform: `scaleX(${flip})`, transition: 'transform 0.25s ease' }}
    >
      <defs>
        <linearGradient id="buddyFront" x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="52%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="buddySide" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>

      {/* Floating tiny stars */}
      <path
        className="star-pop"
        d="M14 22 L16.5 27.5 L22 30 L16.5 32.5 L14 38 L11.5 32.5 L6 30 L11.5 27.5 Z"
        fill="#fde047"
      />
      <path
        className="star-pop-delayed"
        d="M102 18 L104 22 L108 24 L104 26 L102 30 L100 26 L96 24 L100 22 Z"
        fill="#fb923c"
      />
      {mood === 'party' && (
        <>
          <circle cx="24" cy="12" r="3.5" fill="#f472b6" className="star-pop" />
          <circle cx="90" cy="12" r="3.5" fill="#38bdf8" className="star-pop-delayed" />
        </>
      )}

      {/* Cute stubby bouncing feet */}
      <ellipse cx="44" cy="100" rx="10" ry="6" fill="#d97706" stroke="#5b2606" strokeWidth="3.2" />
      <ellipse cx="72" cy="100" rx="10" ry="6" fill="#d97706" stroke="#5b2606" strokeWidth="3.2" />

      {/* Open excited left arm with cute fingers */}
      <g className={mood === 'thinking' ? '' : 'arm-cheer-left'}>
        <path
          d="M27 59 Q12 52 8 42 Q6 36 12 37 Q16 38 17 44 Q14 35 19 36 Q24 38 22 46 Q21 40 26 42 Q28 48 31 54"
          fill="#fde047"
          stroke="#5b2606"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Open excited right arm with cute fingers */}
      <g className={mood === 'thinking' ? '' : 'arm-cheer-right'}>
        <path
          d="M89 59 Q104 52 108 42 Q110 36 104 37 Q100 38 99 44 Q102 35 97 36 Q92 38 94 46 Q95 40 90 42 Q88 48 85 54"
          fill="#fde047"
          stroke="#5b2606"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* 3D rounded cube back/side depth */}
      <rect
        x="22"
        y="17"
        width="72"
        height="78"
        rx="26"
        fill="url(#buddySide)"
        stroke="#5b2606"
        strokeWidth="4"
      />

      {/* Sunny yellow rounded cube front face */}
      <rect
        x="27"
        y="19"
        width="64"
        height="72"
        rx="22"
        fill="url(#buddyFront)"
        stroke="#5b2606"
        strokeWidth="3.2"
      />

      {/* Glossy jelly highlights (top-left & right bubbles) */}
      <path
        d="M39 29 Q54 22 72 28"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.72"
      />
      <ellipse cx="81" cy="40" rx="3.4" ry="7.5" fill="#ffffff" opacity="0.65" />
      <circle cx="81" cy="52" r="2.6" fill="#ffffff" opacity="0.6" />

      {/* Big expressive cartoon eyes with cursor tracking */}
      <g className="mascot-blink">
        {/* Left eye */}
        <ellipse cx="47" cy="49" rx="11.5" ry="13.5" fill="#ffffff" stroke="#5b2606" strokeWidth="3" />
        <ellipse
          cx={48 + eyeOffset.x}
          cy={50 + eyeOffset.y}
          rx="6.2"
          ry="7.4"
          fill="#1f1410"
        />
        <circle cx={45.5 + eyeOffset.x} cy={46.5 + eyeOffset.y} r="2.6" fill="#ffffff" />
        <circle cx={50.5 + eyeOffset.x} cy={53.5 + eyeOffset.y} r="1.4" fill="#ffffff" />

        {/* Right eye */}
        <ellipse cx="70" cy="49" rx="11.5" ry="13.5" fill="#ffffff" stroke="#5b2606" strokeWidth="3" />
        <ellipse
          cx={69 + eyeOffset.x}
          cy={50 + eyeOffset.y}
          rx="6.2"
          ry="7.4"
          fill="#1f1410"
        />
        <circle cx={66.5 + eyeOffset.x} cy={46.5 + eyeOffset.y} r="2.6" fill="#ffffff" />
        <circle cx={71.5 + eyeOffset.x} cy={53.5 + eyeOffset.y} r="1.4" fill="#ffffff" />
      </g>

      {/* Rosy coral blush cheeks */}
      <ellipse cx="38" cy="66" rx="6.5" ry="3.6" fill="#fb7185" opacity="0.88" />
      <ellipse cx="79" cy="66" rx="6.5" ry="3.6" fill="#fb7185" opacity="0.88" />

      {/* Adorable laughing mouth with cute buck tooth & pink tongue */}
      {mouthOpen ? (
        <g>
          <path
            d="M47 64 Q58.5 67 70 64 Q69 83 58.5 83 Q48 83 47 64 Z"
            fill="#5b2606"
            stroke="#5b2606"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Cute tiny white tooth */}
          <rect x="54.5" y="65.2" width="8" height="6" rx="2" fill="#ffffff" />
          {/* Pink tongue */}
          <path d="M51.5 76 Q58.5 71 65.5 76 Q63 82.2 58.5 82.2 Q54 82.2 51.5 76 Z" fill="#fb7185" />
        </g>
      ) : (
        <path
          d="M52 70 Q58.5 66 65 70"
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
  const [posX, setPosX] = useState(82)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const [hopping, setHopping] = useState(false)
  const [showBubble, setShowBubble] = useState(true)
  const [tipIndex, setTipIndex] = useState(0)
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 })
  const mascotRef = useRef(null)

  const tips = useMemo(() => TIPS_BY_ROUTE[pathname] || TIPS_BY_ROUTE.default, [pathname])
  const activeTip = tips[tipIndex % tips.length]

  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(false), 7000)
    return () => clearTimeout(timer)
  }, [])

  // Roam playfully across the bottom of the screen
  useEffect(() => {
    if (hidden || paused) return
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const interval = setInterval(() => {
      setPosX((prev) => {
        const minX = 3
        const maxX = 87
        const next = prev + direction * 0.24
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
  }, [direction, hidden, paused])

  // Cursor-tracking cartoon eyes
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
      const max = 3.2
      setEyeOffset({
        x: (dx / dist) * Math.min(max, dist / 45),
        y: (dy / dist) * Math.min(max, dist / 45),
      })
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [hidden])

  const handleMascotClick = () => {
    setTipIndex((i) => (i + 1) % tips.length)
    setShowBubble(true)
    setHopping(false)
    requestAnimationFrame(() => setHopping(true))
    setTimeout(() => setHopping(false), 620)
  }

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => {
          setHidden(false)
          setShowBubble(true)
        }}
        title="Wake up Flowy"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-[#1a1520]/90 px-3 py-1.5 text-[11px] font-semibold text-amber-200 shadow-lg backdrop-blur transition-transform hover:scale-105"
      >
        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
        Flowy
      </button>
    )
  }

  const nearRightEdge = posX > 62
  const nearLeftEdge = posX < 18

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-3 z-40"
      aria-label="Flowy cartoon buddy"
    >
      <div
        ref={mascotRef}
        style={{ left: `${posX}%`, transition: 'left 45ms linear' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="pointer-events-auto absolute bottom-0 flex flex-col items-center select-none"
      >
        {showBubble && (
          <div
            className={`mascot-bubble relative mb-1.5 w-56 rounded-2xl border-2 border-amber-400/60 bg-[#1b1622]/95 px-3.5 py-2.5 text-[11px] leading-snug text-amber-50 shadow-xl shadow-amber-950/50 backdrop-blur-md ${
              nearRightEdge ? '-translate-x-14' : nearLeftEdge ? 'translate-x-14' : ''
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
            <p className="pr-4 font-semibold">{activeTip}</p>
            <p className="mt-1 text-[9px] text-amber-300/80">Tap Flowy for a funny tip 😆</p>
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
            aria-label="Click Flowy cartoon buddy"
            className={`cursor-pointer focus:outline-none ${
              hopping ? 'mascot-hop' : paused ? '' : 'mascot-bob'
            }`}
          >
            <CuteCubeBuddy
              size={82}
              eyeOffset={eyeOffset}
              mood={hopping ? 'party' : 'happy'}
              flip={direction}
            />
          </button>

          <div className="mascot-shadow -mt-1.5 h-2.5 w-14 rounded-full bg-amber-500/40 blur-[3px]" />
        </div>
      </div>
    </div>
  )
}

export default FlowBotMascot
