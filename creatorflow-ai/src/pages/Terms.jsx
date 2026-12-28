import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 text-zinc-300 sm:px-6">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-violet-300 hover:text-violet-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </Link>

      <div className="glass-card space-y-5 rounded-2xl p-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Terms of Service</h1>
          <p className="mt-1 text-xs text-zinc-500">Last updated: December 2026</p>
        </div>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-semibold text-white">1. Acceptable Use</h2>
          <p>
            You must be at least 18 years old to use CreatorFlow AI. You agree not to abuse API
            quotas, create automated accounts to bypass monthly limits, or generate illegal,
            harmful, or deceptive content.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-semibold text-white">2. AI-Generated Output</h2>
          <p>
            AI outputs may occasionally contain inaccuracies. You are responsible for reviewing,
            editing, and verifying all generated scripts, captions, and posts before publishing.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-semibold text-white">3. Plans & Usage Limits</h2>
          <p>
            Free Plan accounts include 15 AI generations per calendar month. Usage limits reset
            automatically on the first day of each month. Accounts that exceed rate limits or abuse
            the service may be temporarily throttled or suspended.
          </p>
        </section>
      </div>
    </div>
  )
}

export default Terms
