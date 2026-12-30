import { useState } from 'react'
import { ShieldCheck, Sparkles, Zap, Lock, Mail, Users } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAuth } from '../context/useAuth'
import { changePassword } from '../services/api'
import { SITE_CONFIG } from '../config/site'

function Settings() {
  const { user } = useAuth()
  const usage = user?.usage || { count: 0, limit: 15, remaining: 15, period: '' }
  const pct = Math.min(100, Math.round((usage.count / Math.max(1, usage.limit)) * 100))

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [saving, setSaving] = useState(false)

  const handlePasswordSubmit = async (e) => {
    e.preventDefault()
    if (passwords.newPassword.length < 6) {
      toast.warning('New password must be at least 6 characters.')
      return
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.warning('New passwords do not match.')
      return
    }

    setSaving(true)
    try {
      await changePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      })
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' })
      toast.success('Password updated successfully!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update password.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Plan & Credits */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Plan & Monthly Credits</h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Current cycle: {usage.period || 'This month'} · Resets automatically every month
              </p>
            </div>
          </div>
          <span className="rounded-full border border-violet-500/30 bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">
            {user?.plan || 'Free Plan'}
          </span>
        </div>

        <div className="mt-5 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-300">
              <strong className="text-white">{usage.count}</strong> of {usage.limit} generations used
            </span>
            <span className={usage.remaining <= 3 ? 'text-amber-300' : 'text-emerald-300'}>
              {usage.remaining} left
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full rounded-full transition-all ${
                pct >= 90
                  ? 'bg-gradient-to-r from-amber-500 to-red-500'
                  : 'bg-gradient-to-r from-violet-500 to-fuchsia-500'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {user?.plan !== 'Pro Plan' && (
          <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl border border-fuchsia-500/25 bg-fuchsia-500/5 p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 shrink-0 text-fuchsia-300" />
              <p className="text-xs text-zinc-300">
                Need 500 generations/month? Reach out to upgrade your store to the{' '}
                <strong className="text-white">Pro Plan ($15/mo)</strong>.
              </p>
            </div>
            <a
              href={SITE_CONFIG.supportMailto}
              className="btn-gradient shrink-0 rounded-xl px-4 py-2 text-xs font-semibold text-white"
            >
              Request Pro Access
            </a>
          </div>
        )}
      </div>

      {/* Account Security */}
      <form onSubmit={handlePasswordSubmit} className="glass-card space-y-4 rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Account Security</h2>
            <p className="mt-0.5 text-xs text-zinc-400">Signed in as {user?.email}</p>
          </div>
        </div>

        <div className="grid gap-4 pt-2 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">Current Password</label>
            <input
              type="password"
              required
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">New Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-300">Confirm Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={passwords.confirmPassword}
              onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0b0b14] px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="btn-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Lock className="h-4 w-4" />
            {saving ? 'Updating...' : 'Update Password'}
          </button>
        </div>
      </form>

      {/* Support & Community */}
      <div className="glass-card flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-semibold text-white">Support &amp; Seller Community</h2>
          <p className="mt-0.5 text-xs text-zinc-400">
            Need help with your account or want to connect with other eBay &amp; Shopify sellers?
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={SITE_CONFIG.supportMailto}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:bg-white/10"
          >
            <Mail className="h-3.5 w-3.5 text-violet-400" />
            Email Support
          </a>
          <a
            href={SITE_CONFIG.communityHref}
            target={SITE_CONFIG.communityUrl ? '_blank' : undefined}
            rel={SITE_CONFIG.communityUrl ? 'noreferrer' : undefined}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-200 hover:bg-emerald-500/20"
          >
            <Users className="h-3.5 w-3.5" />
            Join {SITE_CONFIG.communityLabel}
          </a>
        </div>
      </div>
    </div>
  )
}

export default Settings
