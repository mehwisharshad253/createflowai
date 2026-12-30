import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Sparkles, X } from 'lucide-react'

const TIPS_BY_ROUTE = {
  '/': [
    'Hi! Main Flowy hoon 👋 1 product → 6 promo assets!',
    'Try Live Demo dabao — zero card needed! ✨',
    'eBay ya Shopify store? Scroll neeche dekho! 🚀',
  ],
  '/dashboard': [
    'Ctrl + K dabao kisi bhi tool par jump karne ke liye! ⚡',
    'Aaj 1 Campaign Kit bana ke streak zinda rakho! 🔥',
    'Check your Time Saved chart — nice progress!',
  ],
  '/campaign-kit': [
    '1 product name daalo → 6 ready assets milengi! 🎁',
    'Brand Voice ON rakho taake exact tone aaye!',
    'Download .txt button se poora pack save karo! 💾',
  ],
  '/pipeline': [
    'Board ↔ Calendar toggle karke post dates set karo! 📅',
    'Cards drag & drop karke Ready → Posted karo!',
  ],
  '/brand-voice': [
    'eBay Seller preset try karo — 1 click setup! 🛍️',
    'Roman Urdu ya English — jo chaho select karo!',
  ],
  default: [
    'Hi! Main Flowy hoon — tap me for a quick tip! ✨',
    'Click any card to move it to Ready in Pipeline!',
    'Consistency beats perfection — post 1 thing today! 💜',
  ],
}

function FlowBotMascot() {
  const { pathname } = useLocation()
  const [hidden, setHidden] = useState(false)
  const [posX, setPosX] = useState(84) // percentage across viewport width (safe 4..86)
  const [direction, setDirection] = useState(1) // 1 = right, -1 = left
  const [paused, setPaused] = useState(false)
  const [hopping, setHopping] = useState(false)
  const [showBubble, setShowBubble] = useState(true)
  const [tipIndex, setTipIndex] = useState(0)
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 })
  const mascotRef = useRef(null)

  const tips = useMemo(
    () => TIPS_BY_ROUTE[pathname] || TIPS_BY_ROUTE.default,
    [pathname]
  )
  const activeTip = tips[tipIndex % tips.length]

  // Auto-hide the first welcome bubble gently after 6.5s so it never clutters reading
  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(false), 6500)
    return () => clearTimeout(timer)
  }, [])

  // Smooth roaming left <-> right across the bottom of the screen
  useEffect(() => {
    if (hidden || paused) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const interval = setInterval(() => {
      setPosX((prev) => {
        const minX = 3
        const maxX = 88
        const next = prev + direction * 0.22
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

  // Subtle cute eye tracking toward cursor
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
      const max = 2.6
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
    setTimeout(() => setHopping(false), 600)
  }

  if (hidden) {
    return (
      <button
        type="button"
        onClick={() => {
          setHidden(false)
          setShowBubble(true)
        }}
        title="Wake up Flowy mascot"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-violet-500/40 bg-[#141423]/90 px-3 py-1.5 text-[11px] font-medium text-violet-200 shadow-lg backdrop-blur transition-transform hover:scale-105"
      >
        <Sparkles className="h-3.5 w-3.5 text-fuchsia-400" />
        Flowy
      </button>
    )
  }

  const nearRightEdge = posX > 60
  const nearLeftEdge = posX < 18

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-3 z-40"
      aria-label="Flowy mascot helper"
    >
      <div
        ref={mascotRef}
        style={{ left: `${posX}%`, transition: 'left 45ms linear' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="pointer-events-auto absolute bottom-0 flex flex-col items-center select-none"
      >
        {/* Speech Bubble */}
        {showBubble && (
          <div
            className={`mascot-bubble relative mb-2 w-52 rounded-2xl border border-violet-400/35 bg-[#16162a]/95 px-3.5 py-2.5 text-[11px] leading-snug text-zinc-100 shadow-xl shadow-violet-950/60 backdrop-blur-md ${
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
              className="absolute right-1.5 top-1.5 rounded-full p-0.5 text-zinc-500 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
            <p className="pr-4 font-medium">{activeTip}</p>
            <p className="mt-1 text-[9px] text-violet-300/80">Click Flowy for more tips ✨</p>
          </div>
        )}

        {/* Cute Cartoon Cat-Bot Character */}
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
            aria-label="Talk to Flowy mascot"
            className={`relative cursor-pointer focus:outline-none ${
              hopping ? 'mascot-hop' : paused ? '' : 'mascot-bob'
            }`}
          >
            <svg
              width="74"
              height="74"
              viewBox="0 0 110 110"
              className="drop-shadow-[0_10px_20px_rgba(139,92,246,0.55)]"
              style={{
                transform: `scaleX(${direction})`,
                transition: 'transform 0.3s ease',
              }}
            >
              <defs>
                <linearGradient id="flowyBody" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f0abfc" />
                  <stop offset="48%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
                <linearGradient id="flowyScreen" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e1b4b" />
                  <stop offset="100%" stopColor="#0f0c24" />
                </linearGradient>
              </defs>

              {/* Cute floating antenna sparkle */}
              <line x1="55" y1="18" x2="55" y2="8" stroke="#c084fc" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="55" cy="7" r="4.5" fill="#fde047" />

              {/* Left & Right cat ears */}
              <path d="M27 38 L22 15 L44 29 Z" fill="url(#flowyBody)" />
              <path d="M28 33 L26 21 L38 29 Z" fill="#f9a8d4" opacity="0.85" />
              <path d="M83 38 L88 15 L66 29 Z" fill="url(#flowyBody)" />
              <path d="M82 33 L84 21 L72 29 Z" fill="#f9a8d4" opacity="0.85" />

              {/* Cute curly tail */}
              <path
                d="M24 78 Q8 76 12 62 Q15 54 22 60"
                fill="none"
                stroke="#c084fc"
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Left resting paw */}
              <ellipse cx="22" cy="68" rx="7" ry="10" fill="url(#flowyBody)" />

              {/* Right waving paw */}
              <g className="mascot-wave">
                <ellipse cx="89" cy="60" rx="7.5" ry="11" fill="url(#flowyBody)" />
                <circle cx="89" cy="54" r="3" fill="#f9a8d4" opacity="0.7" />
              </g>

              {/* Main chubby round body */}
              <rect x="20" y="25" width="70" height="62" rx="30" fill="url(#flowyBody)" />
              {/* Soft glossy top highlight */}
              <ellipse cx="46" cy="33" rx="16" ry="5" fill="#ffffff" opacity="0.28" />

              {/* Face visor screen */}
              <rect x="30" y="38" width="50" height="32" rx="15" fill="url(#flowyScreen)" />

              {/* Blinking expressive eyes with cursor tracking */}
              <g className="mascot-blink">
                <circle
                  cx={44 + eyeOffset.x}
                  cy={53 + eyeOffset.y}
                  r="6"
                  fill="#67e8f9"
                />
                <circle
                  cx={46 + eyeOffset.x}
                  cy={51 + eyeOffset.y}
                  r="2"
                  fill="#ffffff"
                />
                <circle
                  cx={66 + eyeOffset.x}
                  cy={53 + eyeOffset.y}
                  r="6"
                  fill="#67e8f9"
                />
                <circle
                  cx={68 + eyeOffset.x}
                  cy={51 + eyeOffset.y}
                  r="2"
                  fill="#ffffff"
                />
              </g>

              {/* Rosy blush cheeks */}
              <ellipse cx="37" cy="61" rx="4.5" ry="2.4" fill="#f472b6" opacity="0.7" />
              <ellipse cx="73" cy="61" rx="4.5" ry="2.4" fill="#f472b6" opacity="0.7" />

              {/* Happy tiny smile */}
              <path
                d="M49 60 Q55 66 61 60"
                fill="none"
                stroke="#f9a8d4"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Cute belly badge heart/sparkle */}
              <path
                d="M55 75 L57 79 L61 80 L57 82 L55 86 L53 82 L49 80 L53 79 Z"
                fill="#fde047"
              />

              {/* Tiny floating feet */}
              <ellipse cx="42" cy="91" rx="9" ry="5" fill="#7c3aed" />
              <ellipse cx="68" cy="91" rx="9" ry="5" fill="#7c3aed" />
            </svg>
          </button>

          {/* Soft animated ground shadow */}
          <div className="mascot-shadow -mt-1.5 h-2 w-12 rounded-full bg-violet-500/40 blur-[3px]" />
        </div>
      </div>
    </div>
  )
}

export default FlowBotMascot
