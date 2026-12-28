'use client';

export default function PaginationControls({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-6 flex items-center justify-center gap-3">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="rounded-full border border-[#141619]/12 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#141619] transition hover:border-[#6E1423] hover:text-[#6E1423] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>

      <span className="text-xs font-medium text-[#5B5750]">
        Page {page} of {totalPages}
      </span>

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="rounded-full border border-[#141619]/12 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#141619] transition hover:border-[#6E1423] hover:text-[#6E1423] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
      </button>
    </div>
  );
}
