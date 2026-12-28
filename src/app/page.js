import Footer from "@/components/Footer";
import Navber from "@/components/Navber";
import Hero from "@/components/Hero";
import TotalFundsCard from "@/components/founding/TotalFundsCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PILLARS = [
  {
    step: "01",
    title: "Locate Verified Donors",
    description:
      "Search across all 64 districts by exact blood group, district, and upazila. Only active, verified donors appear in results.",
    href: "/search-donor",
    cta: "Search Registry",
  },
  {
    step: "02",
    title: "Coordinate Urgent Appeals",
    description:
      "Publish hospital-specific blood requests with date, time, and clinical notes so nearby donors can respond without delay.",
    href: "/donation-requests",
    cta: "View Active Appeals",
  },
  {
    step: "03",
    title: "Sustain the Mission",
    description:
      "Contribute to the BloodBridge Foundation to keep emergency coordination, verification, and platform access completely free.",
    href: "/founding",
    cta: "Support Foundation",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#141619]">
      <Navber />
      <Hero />
      <TotalFundsCard />

      {/* Asymmetrical Editorial Process Section */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B8965A]">
              How It Works
            </p>
            <h2 className="font-display mt-4 text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#141619] sm:text-5xl">
              Built for critical moments,{" "}
              <span className="italic text-[#6E1423]">without friction.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#5B5750]">
              When a patient needs blood, clarity matters. Every workflow is
              designed to connect families and donors in minutes.
            </p>
          </div>

          <div className="divide-y divide-[#141619]/[0.1] border-y border-[#141619]/[0.1] lg:col-span-7">
            {PILLARS.map(({ step, title, description, href, cta }) => (
              <div
                key={step}
                className="group flex flex-col justify-between gap-6 py-8 transition-colors sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-6">
                  <span className="font-mono pt-1 text-xs font-semibold tracking-widest text-[#B8965A]">
                    {step}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-[#141619] transition-colors group-hover:text-[#6E1423]">
                      {title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#5B5750]">
                      {description}
                    </p>
                  </div>
                </div>

                <Link
                  href={href}
                  className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#6E1423] transition-transform duration-300 group-hover:translate-x-1"
                >
                  {cta}
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Wine / Charcoal Closing Editorial Band */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#141619] px-8 py-14 text-[#FAF7F2] sm:px-14 sm:py-16">
          <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#B8965A]/60 to-transparent" />
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6B884]">
                Join the Registry
              </p>
              <h2 className="font-display mt-3 text-3xl font-medium leading-tight sm:text-5xl">
                Ready to stand by someone in their hour of need?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="rounded-full bg-[#6E1423] px-7 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#861A2C]"
              >
                Register as Donor
              </Link>
              <Link
                href="/founding"
                className="rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:border-[#D6B884] hover:text-[#D6B884]"
              >
                Donate Funds
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
