import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  LayoutDashboard,
  Rocket,
  KanbanSquare,
  Mic2,
  FileText,
  Video,
  MessageSquareText,
  Repeat2,
  History,
  Settings,
  ArrowRight,
  CornerDownLeft,
} from 'lucide-react'
import { getHistory } from '../services/api'

const QUICK_ACTIONS = [
  { label: 'Launch 1-Click Campaign Kit', path: '/campaign-kit', icon: Rocket, group: 'Actions' },
  { label: 'Open Content Pipeline & Calendar', path: '/pipeline', icon: KanbanSquare, group: 'Actions' },
  { label: 'Configure Brand Voice', path: '/brand-voice', icon: Mic2, group: 'Actions' },
  { label: 'Dashboard & Analytics', path: '/dashboard', icon: LayoutDashboard, group: 'Pages' },
  { label: 'AI Content Generator', path: '/content-generator', icon: FileText, group: 'Pages' },
  { label: 'Video Script Generator', path: '/script-generator', icon: Video, group: 'Pages' },
  { label: 'Caption Generator', path: '/caption-generator', icon: MessageSquareText, group: 'Pages' },
  { label: 'Content Repurposer', path: '/content-repurposer', icon: Repeat2, group: 'Pages' },
  { label: 'Saved History Library', path: '/history', icon: History, group: 'Pages' },
  { label: 'Plan, Credits & Settings', path: '/settings', icon: Settings, group: 'Pages' },
]

function CommandPalette({ open, onClose }) {
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [recentItems, setRecentItems] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!open) return
    let active = true
    setTimeout(() => inputRef.current?.focus(), 20)
    getHistory({ limit: 8 })
      .then(({ data }) => {
        if (active) setRecentItems(data.items || [])
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [open])

  if (!open) return null

  const q = query.trim().toLowerCase()
  const matchedActions = QUICK_ACTIONS.filter(
    (a) => !q || a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
  )
  const matchedHistory = recentItems
    .filter((i) => !q || i.title.toLowerCase().includes(q) || i.prompt.toLowerCase().includes(q))
    .slice(0, 4)
    .map((item) => ({
      label: item.title,
      sub: `${item.type} · ${item.status || 'draft'}`,
      path: item.type === 'idea' ? '/pipeline' : '/history',
      icon: FileText,
      group: 'Recent Library',
    }))

  const results = [...matchedActions, ...matchedHistory]
  const safeIndex = results.length ? Math.min(activeIndex, results.length - 1) : 0

  const go = (path) => {
    setQuery('')
    setActiveIndex(0)
    onClose()
    navigate(path)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((idx) => (idx + 1) % Math.max(1, results.length))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((idx) => (idx - 1 + Math.max(1, results.length)) % Math.max(1, results.length))
    } else if (e.key === 'Enter' && results[safeIndex]) {
      e.preventDefault()
      go(results[safeIndex].path)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="glass-card w-full max-w-xl overflow-hidden rounded-2xl border border-violet-500/30 shadow-2xl shadow-violet-950/60"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-violet-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={handleKeyDown}
            placeholder="Jump to a tool, page, or saved item..."
            className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-zinc-400 hover:text-white"
          >
            ESC
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="py-10 text-center text-sm text-zinc-500">No matching commands found.</p>
          ) : (
            results.map((entry, idx) => {
              const Icon = entry.icon
              const active = idx === safeIndex
              return (
                <button
                  key={`${entry.group}-${entry.label}-${idx}`}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => go(entry.path)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    active ? 'bg-violet-600/25 text-white' : 'text-zinc-300 hover:bg-white/5'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        active ? 'bg-violet-500/30 text-violet-200' : 'bg-white/5 text-zinc-400'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{entry.label}</p>
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                        {entry.sub || entry.group}
                      </p>
                    </div>
                  </div>
                  {active ? (
                    <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-violet-300" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-600" />
                  )}
                </button>
              )
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 text-[11px] text-zinc-500">
          <span>Use ↑↓ arrows to navigate</span>
          <span>Press Enter to open</span>
        </div>
      </div>
    </div>
  )
}

export default CommandPalette
