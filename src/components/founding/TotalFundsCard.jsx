'use client';

import { useEffect, useState } from 'react';
import { Wallet, Users, ClipboardList } from 'lucide-react';

function formatAmount(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount || 0);
}

function formatNumber(num) {
  return new Intl.NumberFormat('en-US').format(num || 0);
}

/**
 * Architectural horizontal ledger strip showing live platform metrics.
 * Pulls from /api/dashboard/stats.
 */
export default function StatsCards() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const apiBase = process.env.NEXT_PUBLIC_API_URL || '';
    fetch(`${apiBase}/api/dashboard/stats`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load');
        return res.json();
      })
      .then((data) => setStats(data))
      .catch(() => setError(true));
  }, []);

  const items = [
    {
      key: 'totalFunding',
      label: 'Humanitarian Funds Raised',
      icon: Wallet,
      value: stats ? formatAmount(stats.totalFunding) : null,
    },
    {
      key: 'totalDonors',
      label: 'Verified Donors',
      icon: Users,
      value: stats ? formatNumber(stats.totalDonors) : null,
    },
    {
      key: 'totalRequests',
      label: 'Coordinated Requests',
      icon: ClipboardList,
      value: stats ? formatNumber(stats.totalRequests) : null,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="editorial-panel grid grid-cols-1 divide-y divide-[#141619]/[0.08] rounded-2xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {items.map(({ key, label, icon: Icon, value }) => (
          <div key={key} className="flex items-center justify-between px-7 py-7">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C867C]">
                {label}
              </p>
              <div className="mt-2">
                {error ? (
                  <p className="text-sm text-[#8C867C]">Unavailable</p>
                ) : value === null ? (
                  <div className="h-9 w-28 animate-pulse rounded-md bg-[#F3EDE2]" />
                ) : (
                  <p className="font-display text-3xl font-medium tracking-tight text-[#141619] sm:text-4xl">
                    {value}
                  </p>
                )}
              </div>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#141619]/[0.08] bg-[#FAF7F2] text-[#6E1423]">
              <Icon size={18} strokeWidth={1.75} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
