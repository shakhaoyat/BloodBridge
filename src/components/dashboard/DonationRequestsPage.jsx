'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import DonationRequestsTable from './DonationRequestsTable';
import StatusFilterTabs from './StatusFilterTabs';
import PaginationControls from './PaginationControls';

const PAGE_SIZE = 10;

/**
 * Route: /dashboard/my-donation-requests        -> <DonationRequestsPage role="donor" userEmail={user.email} />
 * Route: /dashboard/all-blood-donation-request   -> <DonationRequestsPage role="admin" /> or role="volunteer"
 *
 * Permissions differ by role:
 *  - donor: edit/delete own requests, set done/canceled when in-progress
 *  - admin: edit/delete ANY request, set done/canceled
 *  - volunteer: can ONLY change status (no edit/delete)
 */
export default function DonationRequestsPage({ role = 'donor', userEmail = '' }) {
  const normalizedRole = (role || 'donor').toLowerCase();
  const [allRequests, setAllRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const isOwnRequestsOnly = normalizedRole === 'donor';
  const title = isOwnRequestsOnly ? 'My Donation Requests' : 'All Blood Donation Requests';

  useEffect(() => {
    let active = true;
    setLoading(true);
    (async () => {
      try {
        const params = new URLSearchParams();
        if (isOwnRequestsOnly && userEmail) params.set('email', userEmail);
        if (statusFilter !== 'all') params.set('status', statusFilter);

        const res = await fetch(`/api/donation-requests?${params.toString()}`);
        const data = await res.json();
        if (active) setAllRequests(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error('Failed to load donation requests:', e);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [isOwnRequestsOnly, userEmail, statusFilter]);

  // Reset to page 1 whenever the filter changes
  useEffect(() => setPage(1), [statusFilter]);

  const totalPages = Math.max(1, Math.ceil(allRequests.length / PAGE_SIZE));
  const pageItems = useMemo(
    () => allRequests.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [allRequests, page]
  );

  const permissions =
    normalizedRole === 'admin'
      ? { canEdit: true, canDelete: true, canSetDoneCanceled: true }
      : normalizedRole === 'volunteer'
      ? { canChangeStatusDropdown: true }
      : { canEdit: true, canDelete: true, canSetDoneCanceled: true }; // donor, own requests only

  const handleStatusChange = async (id, donationStatus) => {
    const prev = allRequests;
    setAllRequests((list) => list.map((r) => (r._id === id ? { ...r, donationStatus } : r)));
    try {
      const res = await fetch(`/api/donation-requests/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ donationStatus }),
      });
      if (!res.ok) {
        throw new Error('Failed to update status');
      }
      toast.success('Status updated.');
    } catch (e) {
      console.error('Failed to update status:', e);
      setAllRequests(prev);
      toast.error('Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    const prev = allRequests;
    setAllRequests((p) => p.filter((r) => r._id !== id));
    try {
      const res = await fetch(`/api/donation-requests/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        throw new Error('Failed to delete request');
      }
      toast.success('Donation request deleted.');
    } catch (e) {
      console.error('Failed to delete request:', e);
      setAllRequests(prev);
      toast.error('Failed to delete donation request.');
    }
  };

  return (
    <div className="space-y-6 animate-reveal">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
            Coordination
          </p>
          <h1 className="font-display mt-1 text-4xl font-medium tracking-tight text-[var(--text-primary)]">{title}</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {isOwnRequestsOnly
              ? 'Track and manage every request you’ve created.'
              : 'Manage donation requests across the platform.'}
          </p>
        </div>
        {isOwnRequestsOnly && (
          <Link
            href="/dashboard/create-donation-request"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#650D1B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F3] shadow-[0_4px_14px_rgba(101,13,27,0.22)] transition-colors hover:bg-[#A6192E]"
          >
            <PlusCircle size={15} />
            New Request
          </Link>
        )}
      </div>

      <StatusFilterTabs value={statusFilter} onChange={setStatusFilter} />

      {loading ? (
        <div className="editorial-panel rounded-2xl px-6 py-14 text-center text-sm text-[var(--text-muted)]">
          Loading requests…
        </div>
      ) : (
        <>
          <DonationRequestsTable
            requests={pageItems}
            permissions={permissions}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
          <PaginationControls page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
