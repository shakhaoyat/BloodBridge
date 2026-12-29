'use client';

import { useEffect, useState } from 'react';
import { Wallet, Users, ClipboardList } from 'lucide-react';
import { CountUpNumber, Reveal } from '@/components/MotionPrimitives';

function formatAmount(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

function formatNumber(num) {
  return new Intl.NumberFormat('en-US').format(Math.round(num || 0));
}

/**
 * Architectural horizontal ledger strip showing live platform metrics
 * with smooth count-up animations. Pulls from /api/dashboard/stats.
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
      raw: stats?.totalFunding ?? 0,
      format: formatAmount,
    },
    {
      key: 'totalDonors',
      label: 'Verified Donors',
      icon: Users,
      raw: stats?.totalDonors ?? 0,
      format: formatNumber,
    },
    {
      key: 'totalRequests',
      label: 'Coordinated Requests',
      icon: ClipboardList,
      raw: stats?.totalRequests ?? 0,
      format: formatNumber,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="editorial-panel grid grid-cols-1 divide-y divide-[var(--border-subtle)] rounded-2xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {items.map(({ key, label, icon: Icon, raw, format }) => (
            <div key={key} className="flex items-center justify-between px-7 py-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {label}
                </p>
                <div className="mt-2">
                  {error ? (
                    <p className="text-sm text-[var(--text-muted)]">Unavailable</p>
                  ) : stats === null ? (
                    <div className="h-9 w-28 animate-pulse rounded-md bg-[var(--bg-surface-muted)]" />
                  ) : (
                    <p className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
                      <CountUpNumber value={raw} format={format} />
                    </p>
                  )}
                </div>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[#650D1B] dark:text-[#C5A46D]">
                <Icon size={18} strokeWidth={1.75} />
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
