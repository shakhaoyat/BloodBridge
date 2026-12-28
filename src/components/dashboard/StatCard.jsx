'use client';

export default function StatCard({ icon: Icon, label, value, accent = 'red' }) {
  const accents = {
    red: 'border-[#6E1423]/15 bg-[#F8EFF1] text-[#6E1423]',
    amber: 'border-[#B8965A]/25 bg-[#FAF4E8] text-[#9A783D]',
    emerald: 'border-emerald-700/15 bg-emerald-50 text-emerald-800',
  };

  return (
    <div className="editorial-panel editorial-panel-hover rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C867C]">{label}</p>
        <div className={`flex h-10 w-10 items-center justify-center rounded-full border ${accents[accent]}`}>
          <Icon size={17} strokeWidth={1.75} />
        </div>
      </div>
      <p className="font-display mt-4 text-4xl font-medium tracking-tight text-[#141619]">{value}</p>
    </div>
  );
}
