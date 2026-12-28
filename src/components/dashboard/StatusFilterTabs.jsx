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
              ? 'bg-[#6E1423] text-[#FAF7F2]'
              : 'border border-[#141619]/12 bg-white text-[#5B5750] hover:border-[#6E1423]/30 hover:text-[#141619]'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
