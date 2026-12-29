'use client';

export default function StatCard({ icon: Icon, label, value, accent = 'red' }) {
  const accents = {
    red: 'border-[#A6192E]/20 bg-[var(--bg-accent-soft)] text-[#650D1B] dark:text-[#C5A46D]',
    amber: 'border-[#C5A46D]/30 bg-[var(--bg-gold-soft)] text-[#9A783D] dark:text-[#C5A46D]',
    emerald: 'border-emerald-700/20 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300',
  };

  return (
    <div className="editorial-panel editorial-panel-hover rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">{label}</p>
        <div className={`flex h-10 w-10 items-center justify-center rounded-full border ${accents[accent]}`}>
          <Icon size={17} strokeWidth={1.75} />
        </div>
      </div>
      <p className="font-display mt-4 text-4xl font-medium tracking-tight text-[var(--text-primary)]">{value}</p>
    </div>
  );
}
