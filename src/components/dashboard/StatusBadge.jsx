'use client';

const STATUS_STYLES = {
  pending: 'bg-[#FAF4E8] text-[#8C6A2E] border-[#B8965A]/30',
  inprogress: 'bg-sky-50 text-sky-800 border-sky-700/20',
  done: 'bg-emerald-50 text-emerald-800 border-emerald-700/20',
  canceled: 'bg-[#F3EDE2] text-[#5B5750] border-[#141619]/15',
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
