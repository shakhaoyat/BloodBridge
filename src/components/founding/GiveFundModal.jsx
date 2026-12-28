'use client';

import { useState } from 'react';
import { X, Heart, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { getStripe } from '@/lib/stripe-client';

const QUICK_AMOUNTS = [10, 25, 50, 100];

/**
 * Inner form — only rendered once a PaymentIntent (and thus clientSecret)
 * exists, since Stripe Elements needs the clientSecret to mount.
 */
function PaymentForm({ amount, user, onSuccess, onCancel }) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setSubmitting(true);
    setError('');

    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });

    if (stripeError) {
      setError(stripeError.message || 'Payment failed. Try again.');
      setSubmitting(false);
      return;
    }

    if (paymentIntent?.status === 'succeeded') {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || '';
        const res = await fetch(`${apiBase}/api/fundings`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            paymentIntentId: paymentIntent.id,
            name: user?.name,
            email: user?.email,
          }),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data?.message || 'Payment succeeded but recording it failed.');
        }
        onSuccess(amount);
      } catch (err) {
        setError(err.message);
      } finally {
        setSubmitting(false);
      }
    } else {
      setError('Payment did not complete. Try again.');
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <PaymentElement />

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-[#6E1423]/20 bg-[#F8EFF1] px-3.5 py-2.5 text-sm text-[#6E1423]">
          <AlertCircle size={15} className="mt-0.5 flex-shrink-0" />
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="flex-1 rounded-full border border-[#141619]/15 bg-white py-3 text-sm font-medium text-[#141619] hover:bg-[#FAF7F2] transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!stripe || submitting}
          className="flex-[2] flex items-center justify-center gap-2 rounded-full bg-[#6E1423] py-3 text-sm font-medium text-[#FAF7F2] shadow-[0_4px_14px_rgba(110,20,35,0.2)] hover:bg-[#4F0D18] transition-all disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            `Donate $${amount}`
          )}
        </button>
      </div>

      <p className="text-center text-[11px] text-[#8C867C]">
        Payments are processed securely by Stripe. Card details never touch our servers.
      </p>
    </form>
  );
}

export default function GiveFundModal({ user, onClose, onDonated }) {
  const [amount, setAmount] = useState(25);
  const [customAmount, setCustomAmount] = useState('');
  const [clientSecret, setClientSecret] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const effectiveAmount = customAmount ? Number(customAmount) : amount;

  const handleProceed = async () => {
    setError('');
    if (!effectiveAmount || effectiveAmount < 0.5) {
      setError('Enter at least $0.50.');
      return;
    }

    setLoading(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || '';
      const res = await fetch(`${apiBase}/api/fundings/create-payment-intent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: effectiveAmount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || 'Could not start payment.');
      setClientSecret(data.clientSecret);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSuccess = (donatedAmount) => {
    setDone(true);
    onDonated?.(donatedAmount);
    setTimeout(() => onClose(), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#141619]/55 px-4 backdrop-blur-sm">
      <div className="editorial-panel w-full max-w-md rounded-3xl p-7 shadow-2xl">
        <div className="mb-6 flex items-center justify-between border-b border-[#141619]/[0.08] pb-4">
          <div className="flex items-center gap-2.5">
            <Heart size={17} className="text-[#6E1423]" />
            <h2 className="font-display text-2xl font-medium text-[#141619]">Give a Fund</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#8C867C] hover:bg-[#FAF7F2] hover:text-[#141619] transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {done ? (
          <div className="py-8 text-center">
            <CheckCircle2 size={40} className="mx-auto mb-3 text-emerald-700" />
            <p className="font-display text-2xl font-medium text-[#141619]">Thank you for your donation</p>
            <p className="mt-1.5 text-sm text-[#5B5750]">Your contribution helps save lives.</p>
          </div>
        ) : !clientSecret ? (
          <div className="space-y-5">
            <div>
              <label className="mb-2.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B5750]">
                Choose an amount
              </label>
              <div className="mb-3 grid grid-cols-4 gap-2">
                {QUICK_AMOUNTS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => {
                      setAmount(a);
                      setCustomAmount('');
                      setError('');
                    }}
                    className={`rounded-xl border py-2.5 text-sm font-semibold transition-all ${
                      !customAmount && amount === a
                        ? 'border-[#6E1423] bg-[#F8EFF1] text-[#6E1423]'
                        : 'border-[#141619]/12 bg-[#FAF7F2]/60 text-[#141619] hover:border-[#141619]/25'
                    }`}
                  >
                    ${a}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#8C867C]">$</span>
                <input
                  type="number"
                  min="0.5"
                  step="0.01"
                  placeholder="Custom amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setError('');
                  }}
                  className="w-full rounded-xl border border-[#141619]/12 bg-[#FAF7F2]/60 py-3 pl-7 pr-4 text-sm text-[#141619] placeholder-[#8C867C] transition-all focus:border-[#6E1423] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#6E1423]/10"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-[#6E1423]/20 bg-[#F8EFF1] px-3.5 py-2.5 text-sm text-[#6E1423]">
                <AlertCircle size={15} className="mt-0.5 flex-shrink-0" />
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={handleProceed}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#6E1423] py-3.5 text-sm font-medium text-[#FAF7F2] shadow-[0_4px_14px_rgba(110,20,35,0.2)] transition-all hover:bg-[#4F0D18] disabled:opacity-60"
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : 'Continue to payment'}
            </button>
          </div>
        ) : (
          <Elements stripe={getStripe()} options={{ clientSecret, appearance: { theme: 'stripe' } }}>
            <PaymentForm
              amount={effectiveAmount}
              user={user}
              onSuccess={handleSuccess}
              onCancel={onClose}
            />
          </Elements>
        )}
      </div>
    </div>
  );
}
