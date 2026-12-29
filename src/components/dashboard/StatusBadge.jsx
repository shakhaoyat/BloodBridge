'use client';

const STATUS_STYLES = {
  pending: 'bg-[var(--bg-gold-soft)] text-[#8C6A2E] dark:text-[#C5A46D] border-[#C5A46D]/35',
  inprogress: 'bg-sky-50 text-sky-800 border-sky-700/20 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-500/25',
  done: 'bg-emerald-50 text-emerald-800 border-emerald-700/20 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-500/25',
  canceled: 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
};

const STATUS_LABELS = {
  pending: 'Pending',
  inprogress: 'In Progress',
  done: 'Done',
  canceled: 'Canceled',
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.pending;
  const label = STATUS_LABELS[status] || status;

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${style}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
