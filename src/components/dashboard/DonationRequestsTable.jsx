'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Pencil, Trash2, Eye, Check, X as XIcon, User } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function DonationRequestsTable({
  requests = [],
  permissions = {},
  onDelete,
  onStatusChange,
  editHref = (id) => `/dashboard/edit-donation-request/${id}`,
  viewHref = (id) => `/dashboard/donation-requests/${id}`,
}) {
  const { canEdit = false, canDelete = false, canSetDoneCanceled = false, canChangeStatusDropdown = false } = permissions;
  const [confirmId, setConfirmId] = useState(null);

  if (!requests.length) {
    return (
      <div className="editorial-panel rounded-2xl px-6 py-14 text-center">
        <p className="text-sm text-[var(--text-secondary)]">No donation requests to show yet.</p>
      </div>
    );
  }

  const handleDeleteClick = (id) => {
    if (confirmId === id) {
      onDelete?.(id);
      setConfirmId(null);
    } else {
      setConfirmId(id);
    }
  };

  return (
    <div className="editorial-panel overflow-hidden rounded-2xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <th className="px-5 py-3.5 font-semibold">Recipient</th>
              <th className="px-5 py-3.5 font-semibold">Location</th>
              <th className="px-5 py-3.5 font-semibold">Date</th>
              <th className="px-5 py-3.5 font-semibold">Time</th>
              <th className="px-5 py-3.5 font-semibold">Blood Group</th>
              <th className="px-5 py-3.5 font-semibold">Status</th>
              <th className="px-5 py-3.5 font-semibold">Donor Info</th>
              <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {requests.map((req) => {
              const isInProgress = req.donationStatus === 'inprogress';
              return (
                <tr key={req._id} className="transition-colors hover:bg-[var(--bg-canvas)]">
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-[var(--text-primary)]">{req.recipientName}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-[var(--text-secondary)]">
                    {req.recipientUpazila}, {req.recipientDistrict}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-[var(--text-secondary)]">{req.donationDate}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-[var(--text-secondary)]">{req.donationTime}</td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <span className="font-mono rounded-full border border-[#A6192E]/25 bg-[var(--bg-accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[#650D1B] dark:text-[#C5A46D]">
                      {req.bloodGroup}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">
                    {canChangeStatusDropdown ? (
                      <select
                        value={req.donationStatus}
                        onChange={(e) => onStatusChange?.(req._id, e.target.value)}
                        className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[#650D1B] dark:focus:border-[#C5A46D] focus:outline-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="inprogress">In Progress</option>
                        <option value="done">Done</option>
                        <option value="canceled">Canceled</option>
                      </select>
                    ) : (
                      <StatusBadge status={req.donationStatus} />
                    )}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">
                    {isInProgress && req.donorName ? (
                      <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                        <User size={13} className="text-[#A6192E] dark:text-[#C5A46D]" />
                        <span className="font-medium text-[var(--text-primary)]">{req.donorName}</span>
                        <span className="text-[var(--text-muted)]">·</span>
                        <span>{req.donorEmail}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-[var(--text-muted)]">—</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1.5">
                      {isInProgress && canSetDoneCanceled && (
                        <>
                          <button
                            type="button"
                            title="Mark as done"
                            onClick={() => onStatusChange?.(req._id, 'done')}
                            className="rounded-lg border border-emerald-700/20 bg-emerald-50 p-1.5 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 transition-colors"
                          >
                            <Check size={14} />
                          </button>
                          <button
                            type="button"
                            title="Cancel"
                            onClick={() => onStatusChange?.(req._id, 'canceled')}
                            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
                          >
                            <XIcon size={14} />
                          </button>
                        </>
                      )}
                      <Link
                        href={viewHref(req._id)}
                        title="View details"
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] hover:border-[#C5A46D] hover:text-[#650D1B] dark:hover:text-[#C5A46D] transition-colors"
                      >
                        <Eye size={14} />
                      </Link>
                      {canEdit && (
                        <Link
                          href={editHref(req._id)}
                          title="Edit request"
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 text-[var(--text-secondary)] hover:border-[#C5A46D] hover:text-[#650D1B] dark:hover:text-[#C5A46D] transition-colors"
                        >
                          <Pencil size={14} />
                        </Link>
                      )}
                      {canDelete && (
                        <button
                          type="button"
                          title={confirmId === req._id ? 'Click again to confirm' : 'Delete request'}
                          onClick={() => handleDeleteClick(req._id)}
                          onBlur={() => setConfirmId(null)}
                          className={`rounded-lg border p-1.5 transition-colors ${
                            confirmId === req._id
                              ? 'border-[#650D1B] bg-[#650D1B] text-[#FAF8F3]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[#A6192E] hover:text-[#A6192E]'
                          }`}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
