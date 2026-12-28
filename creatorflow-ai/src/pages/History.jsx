import { useCallback, useEffect, useState } from 'react'
import {
  Search,
  Copy,
  Trash2,
  Rocket,
  Lightbulb,
  FileText,
  Video,
  MessageSquareText,
  Repeat2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { toast } from 'react-toastify'
import { getHistory, deleteHistoryItem } from '../services/api'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'campaign', label: 'Campaign Kits' },
  { id: 'content', label: 'Content' },
  { id: 'script', label: 'Scripts' },
  { id: 'caption', label: 'Captions' },
  { id: 'repurpose', label: 'Repurposed' },
  { id: 'idea', label: 'Ideas' },
]

const typeConfig = {
  campaign: { label: 'Campaign Kit', icon: Rocket, cls: 'bg-fuchsia-500/15 text-fuchsia-300' },
  content: { label: 'Content', icon: FileText, cls: 'bg-violet-500/15 text-violet-300' },
  script: { label: 'Script', icon: Video, cls: 'bg-blue-500/15 text-blue-300' },
  caption: { label: 'Caption', icon: MessageSquareText, cls: 'bg-pink-500/15 text-pink-300' },
  repurpose: { label: 'Repurposed', icon: Repeat2, cls: 'bg-sky-500/15 text-sky-300' },
  idea: { label: 'Idea', icon: Lightbulb, cls: 'bg-amber-500/15 text-amber-300' },
}

function History() {
  const [items, setItems] = useState([])
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchItems = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await getHistory({
        type: filter === 'all' ? undefined : filter,
        search: search.trim() || undefined,
      })
      setItems(data.items || [])
    } catch {
      toast.error('Failed to load generation history.')
    } finally {
      setLoading(false)
    }
  }, [filter, search])

  useEffect(() => {
    const timer = setTimeout(fetchItems, 200)
    return () => clearTimeout(timer)
  }, [fetchItems])

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success('Copied to clipboard!')
    } catch {
      toast.error('Could not copy text.')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteHistoryItem(id)
      setItems((prev) => prev.filter((item) => item.id !== id))
      toast.success('Removed from history.')
    } catch {
      toast.error('Failed to delete item.')
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="glass-card flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                filter === f.id
                  ? 'btn-gradient text-white'
                  : 'border border-white/10 bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search history..."
            className="w-full rounded-xl border border-white/10 bg-[#0b0b14] py-2 pl-9 pr-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {loading ? (
        <div className="glass-card rounded-2xl py-14 text-center text-sm text-zinc-400">
          Loading history...
        </div>
      ) : items.length === 0 ? (
        <div className="glass-card rounded-2xl py-14 text-center">
          <p className="text-sm font-medium text-zinc-300">No matching generations found</p>
          <p className="mt-1 text-xs text-zinc-500">
            Try changing the filter or generate new content from the sidebar.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const meta = typeConfig[item.type] || typeConfig.content
            const Icon = meta.icon
            const isOpen = expandedId === item.id
            return (
              <div key={item.id} className="glass-card rounded-2xl p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${meta.cls}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-white">{item.title}</h3>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {meta.label} · {new Date(item.createdAt).toLocaleString()} ·{' '}
                        <span className="capitalize">{item.mode} mode</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(item.output)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-white/10 hover:text-white"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-zinc-400 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-white/10"
                    >
                      {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      {isOpen ? 'Hide' : 'View'}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <pre className="mt-4 max-h-96 overflow-y-auto whitespace-pre-wrap rounded-xl border border-white/5 bg-[#0a0a12] p-4 font-sans text-sm leading-relaxed text-zinc-200">
                    {item.output}
                  </pre>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default History
