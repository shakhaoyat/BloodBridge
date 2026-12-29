'use client';

import { useState } from 'react';
import { Droplet, MapPin, Calendar, Clock, Building2, User, Mail, HeartHandshake, X } from 'lucide-react';
import toast from 'react-hot-toast';
import StatusBadge from './StatusBadge';

function DonateModal({ open, onClose, donor, onConfirm, submitting }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="editorial-panel relative w-full max-w-md rounded-3xl p-7 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-1 text-[var(--text-muted)] hover:bg-[var(--bg-canvas)] hover:text-[var(--text-primary)] transition-colors"
        >
          <X size={18} />
        </button>

        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--bg-accent-soft)] text-[#650D1B] dark:text-[#C5A46D]">
            <HeartHandshake size={18} />
          </div>
          <div>
            <h3 className="font-display text-2xl font-medium text-[var(--text-primary)]">Confirm Donation</h3>
            <p className="text-xs text-[var(--text-secondary)]">Your details will be shared with the requester.</p>
          </div>
        </div>

        <div className="mb-6 space-y-3">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Donor Name
            </label>
            <input
              value={donor.name}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-secondary)]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
              Donor Email
            </label>
            <input
              value={donor.email}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-secondary)]"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onConfirm}
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#650D1B] py-3.5 text-sm font-medium text-[#FAF8F3] shadow-[0_4px_14px_rgba(101,13,27,0.22)] transition-all hover:bg-[#A6192E] disabled:opacity-70"
        >
          {submitting ? (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          ) : (
            'Confirm Donation'
          )}
        </button>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3.5 border-b border-[var(--border-subtle)] py-3.5 last:border-0">
      <Icon size={16} className="mt-0.5 shrink-0 text-[#A6192E] dark:text-[#C5A46D]" />
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">{value}</p>
      </div>
    </div>
  );
}

export default function DonationRequestDetails({ request, donor, onDonate }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!request) {
    return <div className="py-20 text-center text-sm text-[var(--text-muted)]">Donation request not found.</div>;
  }

  const handleConfirm = async () => {
    setSubmitting(true);
    try {
      await onDonate();
      toast.success('Thank you! Your donation has been confirmed.');
      setModalOpen(false);
    } catch (e) {
      console.error(e);
      toast.error('Failed to confirm donation.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl animate-reveal">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
            Appeal Record
          </p>
          <h1 className="font-display mt-1 text-4xl font-medium tracking-tight text-[var(--text-primary)]">
            Donation Request Details
          </h1>
        </div>
        <StatusBadge status={request.donationStatus} />
      </div>

      <div className="editorial-panel rounded-3xl p-6 sm:p-8">
        <InfoRow icon={User} label="Recipient Name" value={request.recipientName} />
        <InfoRow icon={MapPin} label="Recipient Location" value={`${request.recipientUpazila}, ${request.recipientDistrict}`} />
        <InfoRow icon={Building2} label="Hospital" value={request.hospitalName} />
        <InfoRow icon={MapPin} label="Full Address" value={request.fullAddress} />
        <InfoRow icon={Droplet} label="Blood Group" value={request.bloodGroup} />
        <InfoRow icon={Calendar} label="Donation Date" value={request.donationDate} />
        <InfoRow icon={Clock} label="Donation Time" value={request.donationTime} />
        <InfoRow icon={Mail} label="Requester" value={`${request.requesterName} · ${request.requesterEmail}`} />

        <div className="pt-4">
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">Message</p>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{request.requestMessage}</p>
        </div>

        {request.donationStatus === 'inprogress' && request.donorName && (
          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-sky-700/20 bg-sky-50 px-4 py-3 dark:border-sky-500/25 dark:bg-sky-950/50">
            <User size={15} className="text-sky-800 dark:text-sky-300" />
            <p className="text-sm text-sky-900 dark:text-sky-200">
              Donor confirmed: <span className="font-semibold">{request.donorName}</span> ({request.donorEmail})
            </p>
          </div>
        )}

        {request.donationStatus === 'pending' && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#650D1B] py-3.5 text-sm font-medium text-[#FAF8F3] shadow-[0_4px_14px_rgba(101,13,27,0.22)] transition-all hover:bg-[#A6192E]"
          >
            <HeartHandshake size={17} />
            Donate Blood
          </button>
        )}
      </div>

      <DonateModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        donor={donor}
        onConfirm={handleConfirm}
        submitting={submitting}
      />
    </div>
  );
}
