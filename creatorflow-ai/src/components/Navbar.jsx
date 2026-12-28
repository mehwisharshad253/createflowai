import { Menu, Sparkles, Search } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/campaign-kit': '1-Click Campaign Kit',
  '/pipeline': 'Content Pipeline',
  '/brand-voice': 'Brand Voice',
  '/content-generator': 'AI Content Generator',
  '/script-generator': 'Video Script Generator',
  '/caption-generator': 'Caption Generator',
  '/content-repurposer': 'Content Repurposer',
  '/history': 'History',
  '/settings': 'Plan & Settings',
}

function Navbar({ onMenuClick, onOpenCommand }) {
  const { pathname } = useLocation()
  const { apiStatus } = useAuth()
  const title = pageTitles[pathname] || 'CreatorFlow AI'

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#0d0d16]/80 px-4 backdrop-blur-md lg:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="truncate text-base font-semibold text-white sm:text-lg">{title}</h1>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenCommand}
          className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-400 transition-colors hover:border-violet-500/40 hover:text-white md:inline-flex"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Quick jump...</span>
          <kbd className="rounded border border-white/10 bg-black/30 px-1.5 py-0.5 font-sans text-[10px] text-zinc-400">
            Ctrl K
          </kbd>
        </button>

        {apiStatus.online !== null && (
          <span
            className={`hidden items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium sm:inline-flex ${
              apiStatus.online
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-red-500/30 bg-red-500/10 text-red-300'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                apiStatus.online ? 'bg-emerald-400' : 'bg-red-400'
              }`}
            />
            {apiStatus.online
              ? apiStatus.ai === 'gemini'
                ? 'Gemini Live'
                : 'Demo AI Mode'
              : 'API Offline'}
          </span>
        )}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Workspace</span>
        </div>
      </div>
    </header>
  )
}

export default Navbar
