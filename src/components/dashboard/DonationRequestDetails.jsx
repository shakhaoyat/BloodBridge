'use client';

import { useState } from 'react';
import { Droplet, MapPin, Calendar, Clock, Building2, User, Mail, HeartHandshake, X } from 'lucide-react';
import toast from 'react-hot-toast';
import StatusBadge from './StatusBadge';

function DonateModal({ open, onClose, donor, onConfirm, submitting }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#141619]/55 backdrop-blur-sm" onClick={onClose} />
      <div className="editorial-panel relative w-full max-w-md rounded-3xl p-7 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full p-1 text-[#8C867C] hover:bg-[#FAF7F2] hover:text-[#141619] transition-colors"
        >
          <X size={18} />
        </button>

        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F8EFF1] text-[#6E1423]">
            <HeartHandshake size={18} />
          </div>
          <div>
            <h3 className="font-display text-2xl font-medium text-[#141619]">Confirm Donation</h3>
            <p className="text-xs text-[#5B5750]">Your details will be shared with the requester.</p>
          </div>
        </div>

        <div className="mb-6 space-y-3">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B5750]">
              Donor Name
            </label>
            <input
              value={donor.name}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-[#141619]/10 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#5B5750]"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B5750]">
              Donor Email
            </label>
            <input
              value={donor.email}
              readOnly
              className="w-full cursor-not-allowed rounded-xl border border-[#141619]/10 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#5B5750]"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onConfirm}
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#6E1423] py-3.5 text-sm font-medium text-[#FAF7F2] shadow-[0_4px_14px_rgba(110,20,35,0.2)] transition-all hover:bg-[#4F0D18] disabled:opacity-70"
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
    <div className="flex items-start gap-3.5 border-b border-[#141619]/[0.07] py-3.5 last:border-0">
      <Icon size={16} className="mt-0.5 shrink-0 text-[#6E1423]" />
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C867C]">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-[#141619]">{value}</p>
      </div>
    </div>
  );
}

export default function DonationRequestDetails({ request, donor, onDonate }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!request) {
    return <div className="py-20 text-center text-sm text-[#8C867C]">Donation request not found.</div>;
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
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#141619]/10 pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8965A]">
            Appeal Record
          </p>
          <h1 className="font-display mt-1 text-4xl font-medium tracking-tight text-[#141619]">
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
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C867C]">Message</p>
          <p className="text-sm leading-relaxed text-[#5B5750]">{request.requestMessage}</p>
        </div>

        {request.donationStatus === 'inprogress' && request.donorName && (
          <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-sky-700/20 bg-sky-50 px-4 py-3">
            <User size={15} className="text-sky-800" />
            <p className="text-sm text-sky-900">
              Donor confirmed: <span className="font-semibold">{request.donorName}</span> ({request.donorEmail})
            </p>
          </div>
        )}

        {request.donationStatus === 'pending' && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#6E1423] py-3.5 text-sm font-medium text-[#FAF7F2] shadow-[0_4px_14px_rgba(110,20,35,0.2)] transition-all hover:bg-[#4F0D18]"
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
