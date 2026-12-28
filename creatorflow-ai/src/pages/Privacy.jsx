import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function Privacy() {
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
          <h1 className="text-2xl font-bold text-white">Privacy Policy</h1>
          <p className="mt-1 text-xs text-zinc-500">Last updated: December 2026</p>
        </div>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-semibold text-white">1. Data We Collect</h2>
          <p>
            CreatorFlow AI stores your account name, email address, securely hashed password,
            optional Brand Voice profile, monthly usage count, and generated content history so you
            can access your workspace across sessions.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-semibold text-white">2. AI Processing</h2>
          <p>
            When you generate content, your prompt and optional Brand Voice preferences are sent to
            the Google Gemini API to produce your requested output. Do not submit passwords, payment
            details, health records, or confidential personal data in generation prompts.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-semibold text-white">3. Security & Storage</h2>
          <p>
            Passwords are encrypted with bcrypt before storage, and private routes are protected
            with signed JWT tokens. Generated items are strictly scoped to your account ID so other
            users cannot view your content.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed">
          <h2 className="font-semibold text-white">4. Your Control</h2>
          <p>
            You can delete any generated item or idea from History or the Content Pipeline at any
            time, and update your Brand Voice or password from your workspace settings.
          </p>
        </section>
      </div>
    </div>
  )
}

export default Privacy
