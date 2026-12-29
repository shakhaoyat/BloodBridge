'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Droplet, MapPin, Calendar, Clock, Eye, Search, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';
import Navber from './Navber';
import Footer from './Footer';
import { Reveal } from './MotionPrimitives';

function RequestCard({ request, onView }) {
  return (
    <div className="editorial-panel editorial-panel-hover flex flex-col justify-between rounded-2xl p-6">
      <div>
        <div className="mb-5 flex items-start justify-between border-b border-[var(--border-subtle)] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A6192E] animate-pulse" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A46D]">
                Pending Appeal
              </p>
            </div>
            <h3 className="font-display mt-1.5 text-2xl font-medium text-[var(--text-primary)]">
              {request.recipientName}
            </h3>
          </div>
          <span className="font-mono flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#650D1B] text-xs font-semibold text-[#FAF8F3] transition-transform duration-200 hover:scale-105">
            {request.bloodGroup}
          </span>
        </div>

        <div className="mb-6 space-y-2.5 text-sm text-[var(--text-secondary)]">
          <div className="flex items-center gap-2.5">
            <MapPin size={14} className="shrink-0 text-[#A6192E] dark:text-[#C5A46D]" />
            <span>
              {request.recipientUpazila}, {request.recipientDistrict}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Calendar size={14} className="shrink-0 text-[#C5A46D]" />
            <span>{request.donationDate}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock size={14} className="shrink-0 text-[#C5A46D]" />
            <span>{request.donationTime}</span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onView(request._id)}
        className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] transition-all duration-200 hover:border-[#650D1B] hover:bg-[#650D1B] hover:text-[#FAF8F3]"
      >
        <Eye size={14} />
        View Details
      </button>
    </div>
  );
}

/**
 * Route: /donation-requests (public)
 * Shows all PENDING donation requests. Clicking "View Details" sends logged-in
 * users to the private details page, and redirects guests to /login first.
 */
export default function PublicDonationRequests() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/donation-requests?status=pending');
        const data = await res.json();
        if (active) setRequests(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error('Failed to load donation requests:', e);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleView = (id) => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }
    router.push(`/dashboard/donation-requests/${id}`);
  };

  const filtered = requests.filter((r) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      r.recipientName?.toLowerCase().includes(q) ||
      r.recipientDistrict?.toLowerCase().includes(q) ||
      r.recipientUpazila?.toLowerCase().includes(q) ||
      r.bloodGroup?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      <Navber />

      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="animate-reveal mb-10 flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
              Urgent Appeals
            </p>
            <h1 className="font-display mt-2 text-4xl font-medium tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Blood Donation Requests
            </h1>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Active pending requests from patients who need blood right now.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[#C5A46D] hover:text-[#650D1B] dark:hover:text-[#C5A46D]"
          >
            <ArrowLeft size={14} />
            Home
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-10 max-w-md">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by recipient, location, or blood group…"
            className="w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3 pl-11 pr-5 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-all focus:border-[#650D1B] dark:focus:border-[#C5A46D] focus:outline-none focus:ring-4 focus:ring-[#650D1B]/10"
          />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-56 animate-pulse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="editorial-panel rounded-2xl px-6 py-16 text-center">
            <Droplet size={28} className="mx-auto mb-3 text-[#C5A46D]" />
            <p className="text-sm text-[var(--text-secondary)]">
              {search ? 'No requests match your search.' : 'No pending donation requests right now.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((req, idx) => (
              <Reveal key={req._id} delay={Math.min(idx * 50, 250)}>
                <RequestCard request={req} onView={handleView} />
              </Reveal>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
