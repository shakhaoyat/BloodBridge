'use client';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'inprogress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
  { value: 'canceled', label: 'Canceled' },
];

export default function StatusFilterTabs({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          type="button"
          onClick={() => onChange(f.value)}
          className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
            value === f.value
              ? 'bg-[#650D1B] text-[#FAF8F3]'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#C5A46D] hover:text-[var(--text-primary)]'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
