import { Link, NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Rocket,
  FileText,
  Video,
  MessageSquareText,
  Repeat2,
  KanbanSquare,
  Mic2,
  History,
  Settings,
  LogOut,
  X,
} from 'lucide-react'
import { useAuth } from '../context/useAuth'

const navGroups = [
  {
    label: 'Workspace',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/campaign-kit', label: 'Campaign Kit', icon: Rocket, badge: 'NEW' },
      { to: '/pipeline', label: 'Content Pipeline', icon: KanbanSquare },
      { to: '/brand-voice', label: 'Brand Voice', icon: Mic2 },
    ],
  },
  {
    label: 'AI Tools',
    items: [
      { to: '/content-generator', label: 'Content Generator', icon: FileText },
      { to: '/script-generator', label: 'Script Generator', icon: Video },
      { to: '/caption-generator', label: 'Caption Generator', icon: MessageSquareText },
      { to: '/content-repurposer', label: 'Content Repurposer', icon: Repeat2 },
    ],
  },
  {
    label: 'Account',
    items: [
      { to: '/history', label: 'History', icon: History },
      { to: '/settings', label: 'Plan & Settings', icon: Settings },
    ],
  },
]

function getInitials(name = 'User') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('')
}

function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const usage = user?.usage || { count: 0, limit: 15, remaining: 15 }
  const pct = Math.min(100, Math.round((usage.count / Math.max(1, usage.limit)) * 100))

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-64 shrink-0 flex-col border-r border-white/10 bg-[#0d0d16] transition-transform duration-200 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-500 to-indigo-500 text-base font-extrabold text-white shadow-lg shadow-violet-600/30">
              C
            </div>
            <span className="text-base font-bold tracking-tight text-white">
              CreatorFlow <span className="gradient-text">AI</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-400 hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto p-3.5">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map(({ to, label, icon: Icon, badge }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-violet-600/80 to-indigo-600/50 text-white shadow-md shadow-violet-900/40'
                          : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{label}</span>
                    </span>
                    {badge && (
                      <span className="rounded-full border border-fuchsia-500/30 bg-fuchsia-500/20 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-fuchsia-300">
                        {badge}
                      </span>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="space-y-2.5 border-t border-white/10 p-3.5">
          <Link
            to="/settings"
            onClick={onClose}
            className="block rounded-xl border border-white/10 bg-white/[0.02] p-2.5 transition-colors hover:border-violet-500/35"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-400">Monthly Credits</span>
              <span className={usage.remaining <= 3 ? 'font-semibold text-amber-300' : 'text-zinc-200'}>
                {usage.count} / {usage.limit}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full rounded-full transition-all ${
                  pct >= 90
                    ? 'bg-gradient-to-r from-amber-500 to-red-500'
                    : 'bg-gradient-to-r from-violet-500 to-fuchsia-500'
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </Link>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white">
                {getInitials(user?.name)}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">{user?.name || 'Creator'}</p>
                <p className="truncate text-[11px] text-violet-300">{user?.plan || 'Free Plan'}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              title="Log out"
              className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
