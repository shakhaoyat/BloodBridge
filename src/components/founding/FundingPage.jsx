'use client';

import { useEffect, useMemo, useState } from 'react';
import { Heart, Wallet, Users2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import GiveFundModal from './GiveFundModal';
import PaginationControls from '../users/PaginationControls';
import { AnimatedProgressBar, CountUpNumber } from '../MotionPrimitives';

const PAGE_SIZE = 10;
const ANNUAL_GOAL_USD = 25000;

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatAmount(amount, currency = 'usd') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount || 0);
}

export default function FundingPage() {
  const { user } = useAuth();
  const [fundings, setFundings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [totals, setTotals] = useState({ totalFunding: 0, totalDonations: 0 });

  const loadFundings = async () => {
    setLoading(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || '';
      const [fundingsRes, totalsRes] = await Promise.all([
        fetch(`${apiBase}/api/fundings`),
        fetch(`${apiBase}/api/fundings/total`),
      ]);
      const fundingsData = await fundingsRes.json();
      const totalsData = await totalsRes.json();
      setFundings(Array.isArray(fundingsData) ? fundingsData : []);
      setTotals(totalsData || { totalFunding: 0, totalDonations: 0 });
    } catch (e) {
      console.error('Failed to load fundings:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFundings();
  }, []);

  const totalPages = Math.max(1, Math.ceil(fundings.length / PAGE_SIZE));
  const pageItems = useMemo(
    () => fundings.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [fundings, page]
  );

  const handleDonated = () => {
    setPage(1);
    loadFundings();
  };

  const progressPct = Math.min(100, Math.round(((totals.totalFunding || 0) / ANNUAL_GOAL_USD) * 100));

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border-subtle)] pb-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
            BloodBridge Foundation
          </p>
          <h1 className="font-display mt-2 text-4xl font-medium tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Contributions Ledger
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Transparent record of all humanitarian contributions supporting BloodBridge.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#650D1B] px-6 py-3 text-sm font-medium text-[#FAF8F3] shadow-[0_4px_14px_rgba(101,13,27,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#A6192E]"
        >
          <Heart size={15} />
          Contribute Now
        </button>
      </div>

      {/* Summary ledger + animated campaign progress */}
      <div className="editorial-panel rounded-2xl p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 divide-y divide-[var(--border-subtle)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="flex items-center justify-between sm:pr-6">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Total Funds Raised
              </span>
              <p className="font-display mt-1.5 text-3xl font-medium text-[var(--text-primary)] sm:text-4xl">
                <CountUpNumber
                  value={totals.totalFunding || 0}
                  format={(v) => formatAmount(v)}
                />
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[#C5A46D]">
              <Wallet size={18} />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 sm:pl-6 sm:pt-0">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Total Contributions
              </span>
              <p className="font-display mt-1.5 text-3xl font-medium text-[var(--text-primary)] sm:text-4xl">
                <CountUpNumber
                  value={totals.totalDonations || 0}
                  format={(v) => String(Math.round(v))}
                />
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[#A6192E] dark:text-[#C5A46D]">
              <Users2 size={18} />
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Annual Humanitarian Goal ({formatAmount(ANNUAL_GOAL_USD)})
            </span>
            <span className="font-mono font-semibold text-[#650D1B] dark:text-[#C5A46D]">
              {progressPct}%
            </span>
          </div>
          <AnimatedProgressBar percentage={progressPct} />
        </div>
      </div>

      {loading ? (
        <div className="editorial-panel rounded-2xl px-6 py-14 text-center text-sm text-[var(--text-muted)]">
          Loading contributions…
        </div>
      ) : pageItems.length === 0 ? (
        <div className="editorial-panel rounded-2xl px-6 py-14 text-center text-sm text-[var(--text-secondary)]">
          No donations yet. Be the first to contribute.
        </div>
      ) : (
        <>
          <div className="editorial-panel overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    <th className="px-6 py-4 font-semibold">Donor</th>
                    <th className="px-6 py-4 font-semibold">Amount</th>
                    <th className="px-6 py-4 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {pageItems.map((f) => (
                    <tr key={f._id} className="transition-colors hover:bg-[var(--bg-canvas)]">
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-[var(--text-primary)]">
                        {f.name || 'Anonymous'}
                      </td>
                      <td className="font-mono whitespace-nowrap px-6 py-4 font-semibold text-[#650D1B] dark:text-[#C5A46D]">
                        {formatAmount(f.amount, f.currency)}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-[var(--text-secondary)]">
                        {formatDate(f.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <PaginationControls page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      {modalOpen && (
        <GiveFundModal
          user={user}
          onClose={() => setModalOpen(false)}
          onDonated={handleDonated}
        />
      )}
    </div>
  );
}
