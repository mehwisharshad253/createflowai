import { useEffect, useState } from 'react'
import {
  Plus,
  Calendar,
  KanbanSquare,
  ChevronLeft,
  ChevronRight,
  Copy,
  Trash2,
  Eye,
  X,
  ArrowRight,
  ArrowLeft,
  Rocket,
  FileText,
  Video,
  MessageSquareText,
  Repeat2,
  Lightbulb,
} from 'lucide-react'
import { toast } from 'react-toastify'
import {
  getHistory,
  createIdeaItem,
  updateHistoryItem,
  deleteHistoryItem,
} from '../services/api'

const COLUMNS = [
  { id: 'idea', label: 'Ideas', dot: 'bg-zinc-400', border: 'border-zinc-500/30', pill: 'bg-zinc-500/15 text-zinc-200 border-zinc-500/30' },
  { id: 'draft', label: 'Drafting', dot: 'bg-amber-400', border: 'border-amber-500/30', pill: 'bg-amber-500/15 text-amber-200 border-amber-500/30' },
  { id: 'ready', label: 'Ready to Post', dot: 'bg-violet-400', border: 'border-violet-500/30', pill: 'bg-violet-500/20 text-violet-200 border-violet-500/35' },
  { id: 'posted', label: 'Posted', dot: 'bg-emerald-400', border: 'border-emerald-500/30', pill: 'bg-emerald-500/15 text-emerald-200 border-emerald-500/30' },
]

const STATUS_PILL = Object.fromEntries(COLUMNS.map((c) => [c.id, c.pill]))

const TYPE_META = {
  campaign: { label: 'Campaign Kit', icon: Rocket, cls: 'bg-fuchsia-500/15 text-fuchsia-300' },
  content: { label: 'Content', icon: FileText, cls: 'bg-violet-500/15 text-violet-300' },
  script: { label: 'Script', icon: Video, cls: 'bg-blue-500/15 text-blue-300' },
  caption: { label: 'Caption', icon: MessageSquareText, cls: 'bg-pink-500/15 text-pink-300' },
  repurpose: { label: 'Repurposed', icon: Repeat2, cls: 'bg-sky-500/15 text-sky-300' },
  idea: { label: 'Idea', icon: Lightbulb, cls: 'bg-amber-500/15 text-amber-300' },
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function toDateStr(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function Pipeline() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState('board') // 'board' | 'calendar'
  const [calendarDate, setCalendarDate] = useState(() => {
    const now = new Date()
    return { year: now.getFullYear(), month: now.getMonth() }
  })
  const [dragId, setDragId] = useState(null)
  const [selectedItem, setSelectedItem] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [newIdea, setNewIdea] = useState({ title: '', notes: '', scheduledDate: '' })
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    let active = true
    getHistory()
      .then(({ data }) => {
        if (active) setItems(data.items || [])
      })
      .catch(() => {
        toast.error('Could not load Content Pipeline.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const moveItem = async (id, nextStatus) => {
    const prev = items.find((i) => i.id === id)
    if (!prev || prev.status === nextStatus) return

    setItems((list) => list.map((i) => (i.id === id ? { ...i, status: nextStatus } : i)))
    if (selectedItem?.id === id) {
      setSelectedItem((s) => (s ? { ...s, status: nextStatus } : s))
    }
    try {
      await updateHistoryItem(id, { status: nextStatus })
    } catch {
      setItems((list) => list.map((i) => (i.id === id ? { ...i, status: prev.status } : i)))
      toast.error('Failed to update status.')
    }
  }

  const updateDate = async (id, scheduledDate) => {
    setItems((list) => list.map((i) => (i.id === id ? { ...i, scheduledDate } : i)))
    if (selectedItem?.id === id) {
      setSelectedItem((s) => (s ? { ...s, scheduledDate } : s))
    }
    try {
      await updateHistoryItem(id, { scheduledDate })
      toast.success('Date updated!')
    } catch {
      toast.error('Failed to update date.')
    }
  }

  const handleAddIdea = async (e) => {
    e.preventDefault()
    if (!newIdea.title.trim()) {
      toast.warning('Enter an idea title.')
      return
    }
    setCreating(true)
    try {
      const { data } = await createIdeaItem({
        title: newIdea.title,
        notes: newIdea.notes,
        scheduledDate: newIdea.scheduledDate,
        status: 'idea',
      })
      setItems((prev) => [data.item, ...prev])
      setNewIdea({ title: '', notes: '', scheduledDate: '' })
      setShowAdd(false)
      toast.success('Idea added to Pipeline!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add idea.')
    } finally {
      setCreating(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteHistoryItem(id)
      setItems((prev) => prev.filter((i) => i.id !== id))
      if (selectedItem?.id === id) setSelectedItem(null)
      toast.success('Deleted from Pipeline.')
    } catch {
      toast.error('Failed to delete item.')
    }
  }

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success('Copied!')
    } catch {
      toast.error('Copy failed.')
    }
  }

  const shiftMonth = (delta) => {
    setCalendarDate(({ year, month }) => {
      const d = new Date(year, month + delta, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })
  }

  // Calendar grid cells
  const firstDay = new Date(calendarDate.year, calendarDate.month, 1).getDay()
  const daysInMonth = new Date(calendarDate.year, calendarDate.month + 1, 0).getDate()
  const monthLabel = new Date(calendarDate.year, calendarDate.month, 1).toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  })
  const todayStr = new Date().toISOString().slice(0, 10)
  const unscheduledCount = items.filter((i) => !i.scheduledDate).length

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-white">Content Pipeline</h2>
          <p className="mt-0.5 text-sm text-zinc-400">
            Plan, schedule, and move content from Idea → Posted.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl border border-white/10 bg-[#0d0d17] p-1">
            <button
              type="button"
              onClick={() => setView('board')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                view === 'board'
                  ? 'bg-violet-600/80 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <KanbanSquare className="h-3.5 w-3.5" />
              Board
            </button>
            <button
              type="button"
              onClick={() => setView('calendar')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                view === 'calendar'
                  ? 'bg-violet-600/80 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              Calendar
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setNewIdea({ title: '', notes: '', scheduledDate: '' })
              setShowAdd(true)
            }}
            className="btn-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white"
          >
            <Plus className="h-4 w-4" />
            Add Idea
          </button>
        </div>
      </div>

      {loading ? (
        <div className="glass-card rounded-2xl py-16 text-center text-sm text-zinc-400">
          Loading pipeline...
        </div>
      ) : view === 'board' ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {COLUMNS.map((col, colIndex) => {
            const colItems = items.filter((i) => (i.status || 'draft') === col.id)
            return (
              <div
                key={col.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragId) {
                    moveItem(dragId, col.id)
                    setDragId(null)
                  }
                }}
                className={`glass-card flex min-h-[420px] flex-col rounded-2xl border-t-2 p-3.5 ${col.border}`}
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${col.dot}`} />
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-200">
                      {col.label}
                    </h3>
                  </div>
                  <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] font-medium text-zinc-400">
                    {colItems.length}
                  </span>
                </div>

                <div className="flex-1 space-y-2.5">
                  {colItems.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-white/10 py-8 text-center text-xs text-zinc-500">
                      Drop cards here
                    </div>
                  ) : (
                    colItems.map((item) => {
                      const meta = TYPE_META[item.type] || TYPE_META.content
                      const Icon = meta.icon
                      return (
                        <div
                          key={item.id}
                          draggable
                          onDragStart={() => setDragId(item.id)}
                          onDragEnd={() => setDragId(null)}
                          className="cursor-grab rounded-xl border border-white/10 bg-[#0d0d17] p-3.5 transition-colors hover:border-violet-500/40 active:cursor-grabbing"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-medium ${meta.cls}`}
                            >
                              <Icon className="h-3 w-3" />
                              {meta.label}
                            </span>
                            <button
                              type="button"
                              onClick={() => setSelectedItem(item)}
                              className="text-zinc-500 hover:text-white"
                              title="View details"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <p className="mt-2 line-clamp-2 text-sm font-medium text-white">
                            {item.title}
                          </p>

                          {item.scheduledDate && (
                            <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-violet-300">
                              <Calendar className="h-3 w-3" />
                              {item.scheduledDate}
                            </p>
                          )}

                          <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2.5">
                            <div className="flex items-center gap-1">
                              {colIndex > 0 && (
                                <button
                                  type="button"
                                  onClick={() => moveItem(item.id, COLUMNS[colIndex - 1].id)}
                                  title={`Move to ${COLUMNS[colIndex - 1].label}`}
                                  className="rounded-md bg-white/5 p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
                                >
                                  <ArrowLeft className="h-3.5 w-3.5" />
                                </button>
                              )}
                              {colIndex < COLUMNS.length - 1 && (
                                <button
                                  type="button"
                                  onClick={() => moveItem(item.id, COLUMNS[colIndex + 1].id)}
                                  title={`Move to ${COLUMNS[colIndex + 1].label}`}
                                  className="rounded-md bg-violet-500/15 p-1 text-violet-300 hover:bg-violet-500/30 hover:text-white"
                                >
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleCopy(item.output)}
                                className="rounded-md p-1 text-zinc-500 hover:bg-white/5 hover:text-white"
                                title="Copy"
                              >
                                <Copy className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className="rounded-md p-1 text-zinc-500 hover:bg-red-500/10 hover:text-red-300"
                                title="Delete"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="glass-card overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <h3 className="text-base font-semibold text-white">{monthLabel}</h3>
              {unscheduledCount > 0 && (
                <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] text-zinc-400">
                  {unscheduledCount} unscheduled (click a card in Board to set a date)
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-zinc-300 hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const now = new Date()
                  setCalendarDate({ year: now.getFullYear(), month: now.getMonth() })
                }}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 hover:bg-white/10"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-zinc-300 hover:bg-white/10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 border-b border-white/10 bg-white/[0.02]">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="px-2 py-2.5 text-center text-[11px] font-semibold uppercase tracking-wide text-zinc-500"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 divide-x divide-y divide-white/5">
            {Array.from({ length: firstDay }).map((_, idx) => (
              <div key={`pad-${idx}`} className="min-h-[110px] bg-black/20" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1
              const dateStr = toDateStr(calendarDate.year, calendarDate.month, day)
              const dayItems = items.filter((i) => i.scheduledDate === dateStr)
              const isToday = dateStr === todayStr

              return (
                <div
                  key={dateStr}
                  className={`group flex min-h-[110px] flex-col p-2 transition-colors hover:bg-white/[0.03] ${
                    isToday ? 'bg-violet-500/[0.07]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                        isToday ? 'bg-violet-600 text-white' : 'text-zinc-400'
                      }`}
                    >
                      {day}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setNewIdea({ title: '', notes: '', scheduledDate: dateStr })
                        setShowAdd(true)
                      }}
                      title={`Schedule idea on ${dateStr}`}
                      className="rounded p-0.5 text-zinc-500 opacity-0 transition-opacity hover:bg-white/10 hover:text-white group-hover:opacity-100"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-1.5 space-y-1">
                    {dayItems.slice(0, 3).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className={`block w-full truncate rounded-md border px-1.5 py-1 text-left text-[10px] font-medium transition-opacity hover:opacity-90 ${
                          STATUS_PILL[item.status || 'draft'] || STATUS_PILL.draft
                        }`}
                      >
                        {item.title}
                      </button>
                    ))}
                    {dayItems.length > 3 && (
                      <p className="px-1 text-[10px] text-zinc-500">+{dayItems.length - 3} more</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleAddIdea}
            className="glass-card w-full max-w-md space-y-4 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">Add Content Idea</h3>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Idea Title</label>
              <input
                type="text"
                required
                value={newIdea.title}
                onChange={(e) => setNewIdea({ ...newIdea, title: e.target.value })}
                placeholder="e.g., 5 eBay SEO tricks for beginners"
                className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Notes (optional)</label>
              <textarea
                rows={3}
                value={newIdea.notes}
                onChange={(e) => setNewIdea({ ...newIdea, notes: e.target.value })}
                placeholder="Hook angle, links, or reminders..."
                className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-violet-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Planned Post Date (optional)</label>
              <input
                type="date"
                value={newIdea.scheduledDate}
                onChange={(e) => setNewIdea({ ...newIdea, scheduledDate: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-300 hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={creating}
                className="btn-gradient rounded-xl px-4 py-2 text-xs font-semibold text-white"
              >
                {creating ? 'Adding...' : 'Add to Ideas'}
              </button>
            </div>
          </form>
        </div>
      )}

      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className="glass-card flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl p-6">
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
              <div>
                <h3 className="text-base font-semibold text-white">{selectedItem.title}</h3>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Created {new Date(selectedItem.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-xs text-zinc-300">
                <span>Status:</span>
                <select
                  value={selectedItem.status || 'draft'}
                  onChange={(e) => moveItem(selectedItem.id, e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#0b0b14] px-2.5 py-1 text-xs text-white outline-none focus:border-violet-500"
                >
                  {COLUMNS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-2 text-xs text-zinc-300">
                <span>Post Date:</span>
                <input
                  type="date"
                  value={selectedItem.scheduledDate || ''}
                  onChange={(e) => updateDate(selectedItem.id, e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#0b0b14] px-2.5 py-1 text-xs text-white outline-none focus:border-violet-500"
                />
              </label>

              <button
                type="button"
                onClick={() => handleCopy(selectedItem.output)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200 hover:bg-white/10"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Text
              </button>
            </div>

            <pre className="mt-4 flex-1 overflow-y-auto whitespace-pre-wrap rounded-xl border border-white/5 bg-[#0a0a12] p-4 font-sans text-sm leading-relaxed text-zinc-200">
              {selectedItem.output}
            </pre>
          </div>
        </div>
      )}
    </div>
  )
}

export default Pipeline
