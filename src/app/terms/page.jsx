import Navber from "@/components/Navber";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#141619]">
      <Navber />
      <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B8965A]">
          Governance
        </p>
        <h1 className="font-display mt-2 text-4xl font-medium tracking-tight text-[#141619] sm:text-5xl">
          Terms of Service
        </h1>
        <div className="mt-8 space-y-6 border-t border-[#141619]/10 pt-8 text-base leading-relaxed text-[#5B5750]">
          <p>
            By creating an account on BloodBridge, you agree to use this platform
            responsibly to request, offer, or coordinate blood donations. Donation
            requests should be created in good faith with accurate information.
          </p>
          <p>
            Misuse of the platform — including fraudulent requests, harassment of
            donors, or sharing of contact information for purposes outside blood
            donation coordination — may result in account suspension.
          </p>
          <p>
            BloodBridge facilitates connections between donors and recipients but
            does not provide medical advice or guarantee donor availability.
            Always consult a medical professional for guidance on blood donation
            eligibility and safety.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
