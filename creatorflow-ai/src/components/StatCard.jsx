function StatCard({ title, value, change, icon: Icon, accent = 'from-violet-600/25 to-fuchsia-600/10 text-violet-300' }) {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-zinc-400">{title}</p>
        {Icon && (
          <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${accent}`}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <p className="mt-3 text-2xl font-bold text-white">{value}</p>
      {change && <p className="mt-1 text-xs text-zinc-400">{change}</p>}
    </div>
  )
}

export default StatCard
