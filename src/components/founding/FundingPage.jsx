'use client';

import { useEffect, useMemo, useState } from 'react';
import { Heart, Wallet, Users2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import GiveFundModal from './GiveFundModal';
import PaginationControls from '../users/PaginationControls';

const PAGE_SIZE = 10;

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
  }).format(amount);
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

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#141619]/10 pb-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B8965A]">
            BloodBridge Foundation
          </p>
          <h1 className="font-display mt-2 text-4xl font-medium tracking-tight text-[#141619] sm:text-5xl">
            Contributions Ledger
          </h1>
          <p className="mt-2 text-sm text-[#5B5750]">
            Transparent record of all humanitarian contributions supporting BloodBridge.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-[#6E1423] px-6 py-3 text-sm font-medium text-[#FAF7F2] shadow-[0_4px_14px_rgba(110,20,35,0.2)] transition-colors hover:bg-[#4F0D18]"
        >
          <Heart size={15} />
          Contribute Now
        </button>
      </div>

      {/* Summary ledger */}
      <div className="editorial-panel grid grid-cols-1 divide-y divide-[#141619]/[0.08] rounded-2xl sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="flex items-center justify-between p-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C867C]">
              Total Funds Raised
            </span>
            <p className="font-display mt-1.5 text-3xl font-medium text-[#141619]">
              {formatAmount(totals.totalFunding)}
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#141619]/[0.08] bg-[#FAF7F2] text-[#B8965A]">
            <Wallet size={18} />
          </div>
        </div>

        <div className="flex items-center justify-between p-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C867C]">
              Total Contributions
            </span>
            <p className="font-display mt-1.5 text-3xl font-medium text-[#141619]">
              {totals.totalDonations}
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#141619]/[0.08] bg-[#FAF7F2] text-[#6E1423]">
            <Users2 size={18} />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="editorial-panel rounded-2xl px-6 py-14 text-center text-sm text-[#8C867C]">
          Loading contributions…
        </div>
      ) : pageItems.length === 0 ? (
        <div className="editorial-panel rounded-2xl px-6 py-14 text-center text-sm text-[#5B5750]">
          No donations yet. Be the first to contribute.
        </div>
      ) : (
        <>
          <div className="editorial-panel overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#141619]/[0.08] bg-[#FAF7F2]/70 text-[11px] uppercase tracking-[0.14em] text-[#8C867C]">
                    <th className="px-6 py-4 font-semibold">Donor</th>
                    <th className="px-6 py-4 font-semibold">Amount</th>
                    <th className="px-6 py-4 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141619]/[0.06]">
                  {pageItems.map((f) => (
                    <tr key={f._id} className="transition-colors hover:bg-[#FAF7F2]/60">
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-[#141619]">
                        {f.name || 'Anonymous'}
                      </td>
                      <td className="font-mono whitespace-nowrap px-6 py-4 font-semibold text-[#6E1423]">
                        {formatAmount(f.amount, f.currency)}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-[#5B5750]">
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
