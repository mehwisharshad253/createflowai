import { Link } from 'react-router-dom'
import { Mic2 } from 'lucide-react'
import { useAuth } from '../context/useAuth'

function BrandVoiceToggle({ checked, onChange }) {
  const { user } = useAuth()
  const bv = user?.brandVoice || {}
  const configured = Boolean(bv.brandName || bv.niche || bv.targetAudience || bv.sampleStyle)

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
      <label className="flex cursor-pointer items-center gap-2.5 text-xs text-zinc-200">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4 w-4 rounded accent-violet-500"
        />
        <span className="flex items-center gap-1.5 font-medium">
          <Mic2 className="h-3.5 w-3.5 text-violet-400" />
          Apply Brand Voice
        </span>
      </label>

      {configured ? (
        <span className="truncate text-[11px] text-violet-300">
          {bv.brandName || bv.niche} · {bv.language || 'English'}
        </span>
      ) : (
        <Link
          to="/brand-voice"
          className="shrink-0 text-[11px] font-medium text-violet-300 underline decoration-violet-500/50 underline-offset-2 hover:text-violet-200"
        >
          Set up →
        </Link>
      )}
    </div>
  )
}

export default BrandVoiceToggle
