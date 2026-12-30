import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Rocket,
  Mic2,
  KanbanSquare,
  FileText,
  Video,
  MessageSquareText,
  Repeat2,
  Lightbulb,
  Sparkles,
  ArrowRight,
  Clock,
  Flame,
  TrendingUp,
} from 'lucide-react'
import { toast } from 'react-toastify'
import StatCard from '../components/StatCard'
import Reveal from '../components/Reveal'
import { useAuth } from '../context/useAuth'
import { getDashboardStats } from '../services/api'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

function formatRelativeTime(iso) {
  const diffMs = Date.now() - new Date(iso).getTime()
  const mins = Math.max(1, Math.floor(diffMs / 60000))
  if (mins < 60) return `${mins} min${mins === 1 ? '' : 's'} ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`
  const days = Math.floor(hours / 24)
  return `${days} day${days === 1 ? '' : 's'} ago`
}

function formatTimeSaved(mins = 0) {
  if (mins < 60) return `${mins}m`
  const hrs = (mins / 60).toFixed(1)
  return `${hrs.endsWith('.0') ? hrs.slice(0, -2) : hrs} hrs`
}

const featureCards = [
  {
    to: '/content-generator',
    title: 'AI Content Generator',
    description: 'Generate ideas, blog posts, social media content and more.',
    icon: FileText,
    iconStyle: 'bg-violet-500/15 text-violet-300 border-violet-500/25',
  },
  {
    to: '/script-generator',
    title: 'Video Script Generator',
    description: 'Create engaging scripts for YouTube, TikTok and more.',
    icon: Video,
    iconStyle: 'bg-blue-500/15 text-blue-300 border-blue-500/25',
  },
  {
    to: '/caption-generator',
    title: 'Caption Generator',
    description: 'Write catchy captions for all social media platforms.',
    icon: MessageSquareText,
    iconStyle: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/25',
  },
  {
    to: '/content-repurposer',
    title: 'Content Repurposer',
    description: 'Turn one piece of content into multiple formats.',
    icon: Repeat2,
    iconStyle: 'bg-sky-500/15 text-sky-300 border-sky-500/25',
  },
]

const typeMeta = {
  campaign: { label: 'Campaign Kit', badge: 'bg-fuchsia-500/15 text-fuchsia-300', icon: Rocket },
  content: { label: 'AI Content', badge: 'bg-violet-500/15 text-violet-300', icon: FileText },
  script: { label: 'Video Script', badge: 'bg-amber-500/15 text-amber-300', icon: Video },
  caption: {
    label: 'Social Media Caption',
    badge: 'bg-pink-500/15 text-pink-300',
    icon: MessageSquareText,
  },
  repurpose: { label: 'Repurposed', badge: 'bg-sky-500/15 text-sky-300', icon: Repeat2 },
  idea: { label: 'Idea', badge: 'bg-amber-500/15 text-amber-300', icon: Lightbulb },
}

function Dashboard() {
  const { user } = useAuth()
  const [counts, setCounts] = useState({
    total: 0,
    content: 0,
    script: 0,
    caption: 0,
    repurpose: 0,
    campaign: 0,
  })
  const [pipeline, setPipeline] = useState({ idea: 0, draft: 0, ready: 0, posted: 0 })
  const [dailyActivity, setDailyActivity] = useState([])
  const [insights, setInsights] = useState({
    timeSavedMinutes: 0,
    totalWords: 0,
    streak: 0,
    brandVoiceUsed: 0,
    scheduledCount: 0,
  })
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDashboardStats()
      .then(({ data }) => {
        setCounts(data.counts)
        setPipeline(data.pipeline || { idea: 0, draft: 0, ready: 0, posted: 0 })
        setDailyActivity(data.dailyActivity || [])
        if (data.insights) setInsights(data.insights)
        setRecent(data.recent || [])
      })
      .catch(() => {
        toast.error('Could not load dashboard stats. Make sure the backend server is running.')
      })
      .finally(() => setLoading(false))
  }, [])

  const firstName = user?.name?.split(' ')[0] || 'Creator'
  const bv = user?.brandVoice || {}
  const voiceReady = Boolean(bv.brandName || bv.niche || bv.targetAudience || bv.sampleStyle)
  const maxBar = Math.max(1, ...dailyActivity.map((d) => d.count))

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {getGreeting()}, <span className="gradient-text">{firstName}</span> ✨
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Create faster, stay consistent, and ship campaigns in one workspace.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/pipeline"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/10"
          >
            <KanbanSquare className="h-4 w-4 text-sky-400" />
            Calendar & Board
          </Link>
          <Link
            to="/campaign-kit"
            className="btn-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Rocket className="h-4 w-4" />
            1-Click Campaign Kit
          </Link>
        </div>
      </div>

      {/* KPI Row */}
      <Reveal>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Time Saved"
          value={loading ? '—' : formatTimeSaved(insights.timeSavedMinutes)}
          change="vs writing from scratch"
          icon={Clock}
          accent="from-emerald-600/30 to-teal-600/15 text-emerald-300"
        />
        <StatCard
          title="Total Assets"
          value={loading ? '—' : counts.total}
          change={`${insights.totalWords.toLocaleString()} words generated`}
          icon={Sparkles}
          accent="from-violet-600/30 to-fuchsia-600/15 text-violet-300"
        />
        <StatCard
          title="Campaign Kits"
          value={loading ? '—' : counts.campaign}
          change="6-asset launch packs"
          icon={Rocket}
          accent="from-fuchsia-600/30 to-pink-600/15 text-fuchsia-300"
        />
        <StatCard
          title="Creation Streak"
          value={loading ? '—' : `${insights.streak} day${insights.streak === 1 ? '' : 's'}`}
          change={`${insights.scheduledCount} scheduled on calendar`}
          icon={Flame}
          accent="from-amber-600/30 to-orange-600/15 text-amber-300"
        />
        </div>
      </Reveal>

      {/* Analytics Chart + Brand Voice / Pipeline */}
      <Reveal delay={80}>
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="glass-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="flex items-center gap-2 text-base font-semibold text-white">
                <TrendingUp className="h-4 w-4 text-violet-400" />
                7-Day Output Activity
              </h3>
              <p className="mt-0.5 text-xs text-zinc-400">
                Real generation volume tracked from MongoDB
              </p>
            </div>
            <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium text-violet-300">
              {insights.brandVoiceUsed} w/ Brand Voice
            </span>
          </div>

          <div className="mt-6 flex h-40 items-end justify-between gap-2 sm:gap-4">
            {dailyActivity.length === 0 ? (
              <div className="flex h-full w-full items-center justify-center text-xs text-zinc-500">
                Loading activity...
              </div>
            ) : (
              dailyActivity.map((day) => {
                const heightPct = day.count === 0 ? 6 : Math.max(16, Math.round((day.count / maxBar) * 100))
                return (
                  <div key={day.date} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <span className="text-[11px] font-medium text-zinc-300">
                      {day.count > 0 ? day.count : ''}
                    </span>
                    <div className="flex w-full flex-1 items-end">
                      <div
                        title={`${day.date}: ${day.count} item(s)`}
                        className={`w-full rounded-t-lg transition-all duration-300 ${
                          day.count > 0
                            ? 'bg-gradient-to-t from-violet-600 via-purple-500 to-fuchsia-400 shadow-lg shadow-violet-900/40'
                            : 'bg-white/5'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-[11px] text-zinc-500">{day.label}</span>
                  </div>
                )
              })
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <Link
            to="/brand-voice"
            className="glass-card glass-card-hover flex flex-1 flex-col justify-between rounded-2xl p-5"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                <Mic2 className="h-5 w-5" />
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  voiceReady
                    ? 'border border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                    : 'border border-amber-500/30 bg-amber-500/15 text-amber-300'
                }`}
              >
                {voiceReady ? 'ACTIVE' : 'SETUP'}
              </span>
            </div>
            <div className="mt-3">
              <h3 className="text-base font-semibold text-white">Brand Voice Memory</h3>
              <p className="mt-1 text-xs text-zinc-400">
                {voiceReady
                  ? `${bv.brandName || bv.niche} · ${bv.language || 'English'}`
                  : 'Save your tone, language & CTA once for every tool.'}
              </p>
            </div>
          </Link>

          <Link
            to="/pipeline"
            className="glass-card glass-card-hover flex flex-1 flex-col justify-between rounded-2xl p-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <KanbanSquare className="h-4 w-4 text-sky-400" />
                Pipeline Funnel
              </h3>
              <span className="text-xs font-medium text-sky-300">{pipeline.ready} ready</span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2 text-center">
              {[
                ['Idea', pipeline.idea],
                ['Draft', pipeline.draft],
                ['Ready', pipeline.ready],
                ['Posted', pipeline.posted],
              ].map(([label, num]) => (
                <div key={label} className="rounded-xl bg-white/5 py-2">
                  <p className="text-base font-bold text-white">{loading ? '—' : num}</p>
                  <p className="text-[10px] text-zinc-400">{label}</p>
                </div>
              ))}
            </div>
          </Link>
        </div>
      </div>
      </Reveal>

      {/* 2x2 Core Generators */}
      <Reveal delay={100}>
      <div className="grid gap-4 md:grid-cols-2">
        {featureCards.map(({ to, title, description, icon: Icon, iconStyle }) => (
          <div
            key={to}
            className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${iconStyle}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{description}</p>
            </div>
            <div className="mt-5">
              <Link
                to={to}
                className="btn-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
      </Reveal>

      {/* Recent Activity */}
      <Reveal delay={120}>
      <section className="glass-card rounded-2xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-white">Recent Activity</h3>
          <Link
            to="/history"
            className="inline-flex items-center gap-1 text-xs font-medium text-violet-300 transition-colors hover:text-violet-200"
          >
            View All
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="py-8 text-center text-sm text-zinc-500">Loading recent activity...</div>
        ) : recent.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/10 py-10 text-center">
            <p className="text-sm text-zinc-400">No generations yet.</p>
            <p className="mt-1 text-xs text-zinc-500">
              Try the 1-Click Campaign Kit above to create your first launch pack!
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {recent.map((item) => {
              const meta = typeMeta[item.type] || typeMeta.content
              const Icon = meta.icon
              return (
                <Link
                  key={item.id}
                  to="/history"
                  className="flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-white/[0.02]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${meta.badge}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">{item.title}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-zinc-500">
                        <Clock className="h-3 w-3" />
                        Created {formatRelativeTime(item.createdAt)}
                      </p>
                    </div>
                  </div>
                  <span className="hidden shrink-0 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] capitalize text-zinc-300 sm:inline-flex">
                    {item.status || 'draft'}
                  </span>
                </Link>
              )
            })}
          </div>
        )}
      </section>
      </Reveal>
    </div>
  )
}

export default Dashboard
