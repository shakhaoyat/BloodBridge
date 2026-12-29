'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function PaginationControls({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1
  );

  return (
    <div className="flex items-center justify-center gap-1.5 pt-2">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:border-[#C5A46D] hover:text-[#650D1B] dark:hover:text-[#C5A46D] disabled:opacity-35 transition-colors"
      >
        <ChevronLeft size={16} />
      </button>

      {pages.map((p, i) => (
        <span key={p} className="flex items-center">
          {i > 0 && pages[i - 1] !== p - 1 && <span className="px-1 text-[var(--text-muted)]">…</span>}
          <button
            type="button"
            onClick={() => onPageChange(p)}
            className={`min-w-[36px] rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              p === page
                ? 'bg-[#650D1B] text-[#FAF8F3]'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#C5A46D] hover:text-[var(--text-primary)]'
            }`}
          >
            {p}
          </button>
        </span>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:border-[#C5A46D] hover:text-[#650D1B] dark:hover:text-[#C5A46D] disabled:opacity-35 transition-colors"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
