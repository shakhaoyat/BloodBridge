import Navber from "@/components/Navber";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      <Navber />
      <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
          Governance
        </p>
        <h1 className="font-display mt-2 text-4xl font-medium tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Privacy Policy
        </h1>
        <div className="mt-8 space-y-6 border-t border-[var(--border-subtle)] pt-8 text-base leading-relaxed text-[var(--text-secondary)]">
          <p>
            BloodBridge collects the information you provide during registration —
            name, email, blood group, location, and avatar — to operate the
            donation request and donor search features of the platform.
          </p>
          <p>
            When you confirm a donation or create a donation request, your name and
            email may be shared with the other party involved (donor ↔ requester)
            so they can coordinate directly. This information is not shared with
            anyone else.
          </p>
          <p>
            Your password is stored securely and is never visible to BloodBridge
            staff. You can update or remove your profile information at any time
            from your dashboard.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
