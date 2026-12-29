'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Users, Wallet, Droplet, ArrowRight, PlusCircle } from 'lucide-react';
import StatCard from './StatCard';
import DonationRequestsTable from './DonationRequestsTable';
import { CountUpNumber } from '../MotionPrimitives';

/**
 * Dashboard home page, route: /dashboard
 *
 * role: 'donor' | 'volunteer' | 'admin'
 * userName: logged-in user's display name
 *
 * Data fetching is left to you to wire to your API — pass in already-fetched
 * data via props, or adapt the two effects below to your data layer
 * (e.g. swap fetch() calls for your existing axios/react-query hooks).
 */
export default function DashboardHome({ role = 'donor', userName = '', userEmail = '' }) {
  const normalizedRole = (role || 'donor').toLowerCase();
  const isDonor = normalizedRole === 'donor';

  const [recentRequests, setRecentRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(isDonor);

  const [stats, setStats] = useState({ totalDonors: 0, totalFunding: 0, totalRequests: 0 });
  const [statsLoading, setStatsLoading] = useState(!isDonor);

  // Donor: fetch up to 3 most recent own requests
  useEffect(() => {
    if (!isDonor || !userEmail) return;
    let active = true;
    (async () => {
      try {
        const res = await fetch(`/api/donation-requests?email=${encodeURIComponent(userEmail)}`);
        const data = await res.json();
        if (active) setRecentRequests(Array.isArray(data) ? data.slice(0, 3) : []);
      } catch (e) {
        console.error('Failed to load recent donation requests:', e);
      } finally {
        if (active) setRequestsLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [isDonor, userEmail]);

  // Admin / Volunteer: fetch dashboard stats
  useEffect(() => {
    if (isDonor) return;
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/dashboard/stats');
        const data = await res.json();
        if (active) setStats(data);
      } catch (e) {
        console.error('Failed to load dashboard stats:', e);
      } finally {
        if (active) setStatsLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [isDonor]);

  return (
    <div className="space-y-8 animate-reveal">
      {/* Welcome */}
      <div className="border-b border-[var(--border-subtle)] pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
          Overview
        </p>
        <h1 className="font-display mt-1.5 text-4xl font-medium tracking-tight text-[var(--text-primary)]">
          Welcome back, <span className="italic text-[#650D1B] dark:text-[#C5A46D]">{userName || 'there'}</span>
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
          {isDonor
            ? 'Here is a summary of your recent blood donation requests.'
            : 'Platform coordination overview and live metrics.'}
        </p>
      </div>

      {/* Admin / Volunteer: stat cards */}
      {!isDonor && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <StatCard
            icon={Users}
            label="Total Donors"
            value={
              statsLoading ? (
                '—'
              ) : (
                <CountUpNumber
                  value={stats.totalDonors || 0}
                  format={(v) => String(Math.round(v))}
                />
              )
            }
            accent="red"
          />
          <StatCard
            icon={Wallet}
            label="Total Funding"
            value={
              statsLoading ? (
                '—'
              ) : (
                <CountUpNumber
                  value={stats.totalFunding || 0}
                  format={(v) =>
                    new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'USD',
                      maximumFractionDigits: 0,
                    }).format(v)
                  }
                />
              )
            }
            accent="amber"
          />
          <StatCard
            icon={Droplet}
            label="Blood Requests"
            value={
              statsLoading ? (
                '—'
              ) : (
                <CountUpNumber
                  value={stats.totalRequests || 0}
                  format={(v) => String(Math.round(v))}
                />
              )
            }
            accent="emerald"
          />
        </div>
      )}

      {/* Donor: recent requests */}
      {isDonor && !requestsLoading && recentRequests.length > 0 && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">Recent Donation Requests</h2>
            <Link
              href="/dashboard/create-donation-request"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#650D1B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F3] transition-colors hover:bg-[#A6192E]"
            >
              <PlusCircle size={14} />
              New Request
            </Link>
          </div>

          <DonationRequestsTable
            requests={recentRequests}
            permissions={{ canEdit: true, canDelete: true, canSetDoneCanceled: true }}
          />

          <div className="flex justify-center pt-1">
            <Link
              href="/dashboard/my-donation-requests"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#650D1B] dark:text-[#C5A46D] hover:text-[#A6192E] transition-colors"
            >
              View all requests
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}

      {/* Donor with zero requests yet */}
      {isDonor && !requestsLoading && recentRequests.length === 0 && (
        <div className="editorial-panel rounded-2xl px-6 py-14 text-center">
          <p className="text-sm text-[var(--text-secondary)] mb-5">You haven&apos;t made any donation requests yet.</p>
          <Link
            href="/dashboard/create-donation-request"
            className="inline-flex items-center gap-2 rounded-full bg-[#650D1B] px-6 py-3 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#A6192E]"
          >
            <PlusCircle size={15} />
            Create your first request
          </Link>
        </div>
      )}
    </div>
  );
}
