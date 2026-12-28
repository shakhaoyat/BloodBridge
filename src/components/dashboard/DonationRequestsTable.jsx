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
        <p className="text-sm text-[#5B5750]">No donation requests to show yet.</p>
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
            <tr className="border-b border-[#141619]/[0.08] bg-[#FAF7F2]/80 text-[11px] uppercase tracking-[0.14em] text-[#8C867C]">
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
          <tbody className="divide-y divide-[#141619]/[0.06]">
            {requests.map((req) => {
              const isInProgress = req.donationStatus === 'inprogress';
              return (
                <tr key={req._id} className="transition-colors hover:bg-[#FAF7F2]/60">
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-[#141619]">{req.recipientName}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#5B5750]">
                    {req.recipientUpazila}, {req.recipientDistrict}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#5B5750]">{req.donationDate}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#5B5750]">{req.donationTime}</td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <span className="font-mono rounded-full border border-[#6E1423]/20 bg-[#F8EFF1] px-2.5 py-0.5 text-xs font-semibold text-[#6E1423]">
                      {req.bloodGroup}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">
                    {canChangeStatusDropdown ? (
                      <select
                        value={req.donationStatus}
                        onChange={(e) => onStatusChange?.(req._id, e.target.value)}
                        className="rounded-lg border border-[#141619]/15 bg-white px-2.5 py-1.5 text-xs text-[#141619] focus:border-[#6E1423] focus:outline-none"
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
                      <div className="flex items-center gap-1.5 text-xs text-[#5B5750]">
                        <User size={13} className="text-[#6E1423]" />
                        <span className="font-medium text-[#141619]">{req.donorName}</span>
                        <span className="text-[#8C867C]">·</span>
                        <span>{req.donorEmail}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-[#8C867C]">—</span>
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
                            className="rounded-lg border border-emerald-700/20 bg-emerald-50 p-1.5 text-emerald-800 hover:bg-emerald-100 transition-colors"
                          >
                            <Check size={14} />
                          </button>
                          <button
                            type="button"
                            title="Cancel"
                            onClick={() => onStatusChange?.(req._id, 'canceled')}
                            className="rounded-lg border border-[#141619]/12 bg-[#FAF7F2] p-1.5 text-[#5B5750] hover:bg-[#F3EDE2] transition-colors"
                          >
                            <XIcon size={14} />
                          </button>
                        </>
                      )}
                      <Link
                        href={viewHref(req._id)}
                        title="View details"
                        className="rounded-lg border border-[#141619]/10 bg-white p-1.5 text-[#5B5750] hover:border-[#6E1423]/40 hover:text-[#6E1423] transition-colors"
                      >
                        <Eye size={14} />
                      </Link>
                      {canEdit && (
                        <Link
                          href={editHref(req._id)}
                          title="Edit request"
                          className="rounded-lg border border-[#141619]/10 bg-white p-1.5 text-[#5B5750] hover:border-[#6E1423]/40 hover:text-[#6E1423] transition-colors"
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
                              ? 'border-[#6E1423] bg-[#6E1423] text-white'
                              : 'border-[#141619]/10 bg-white text-[#5B5750] hover:border-[#6E1423]/40 hover:text-[#6E1423]'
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
