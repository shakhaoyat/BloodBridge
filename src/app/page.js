import Footer from "@/components/Footer";
import Navber from "@/components/Navber";
import Hero from "@/components/Hero";
import TotalFundsCard from "@/components/founding/TotalFundsCard";
import { Reveal } from "@/components/MotionPrimitives";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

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

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const TESTIMONIALS = [
  {
    quote:
      "Within twenty minutes of posting an urgent appeal at Dhaka Medical, two verified O-negative donors reached out.",
    author: "Dr. Farhana Rahman",
    role: "Hematology Resident · Dhaka",
  },
  {
    quote:
      "Knowing our family could search by exact upazila brought calm to the most stressful night of our lives.",
    author: "Tariqul Islam",
    role: "Recipient Family · Rajshahi",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      <Navber />
      <Hero />
      <TotalFundsCard />

      {/* Blood Group Directory Strip */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-10 lg:flex-row lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
                Compatibility &amp; Registry
              </p>
              <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[var(--text-primary)]">
                Every blood group, ready to respond.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {BLOOD_GROUPS.map((group) => (
                <Link
                  key={group}
                  href="/search-donor"
                  className="font-mono inline-flex h-11 w-12 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-semibold text-[#650D1B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#650D1B] hover:bg-[#650D1B] hover:text-[#FAF8F3] dark:text-[#C5A46D] dark:hover:border-[#C5A46D] dark:hover:bg-[#650D1B] dark:hover:text-[#FAF8F3]"
                >
                  {group}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Asymmetrical Editorial Process Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
              How It Works
            </p>
            <h2 className="font-display mt-4 text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl">
              Built for critical moments,{" "}
              <span className="italic text-[#650D1B] dark:text-[#C5A46D]">
                without friction.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
              When a patient needs blood, clarity matters. Every workflow is
              designed to connect families and donors in minutes.
            </p>
          </Reveal>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-7">
            {PILLARS.map(({ step, title, description, href, cta }, idx) => (
              <Reveal key={step} delay={idx * 80}>
                <div className="group flex flex-col justify-between gap-6 py-8 transition-colors sm:flex-row sm:items-center">
                  <div className="flex items-start gap-6">
                    <span className="font-mono pt-1 text-xs font-semibold tracking-widest text-[#C5A46D]">
                      {step}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-medium text-[var(--text-primary)] transition-colors group-hover:text-[#650D1B] dark:group-hover:text-[#C5A46D]">
                        {title}
                      </h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
                        {description}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={href}
                    className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#650D1B] transition-transform duration-300 group-hover:translate-x-1 dark:text-[#C5A46D]"
                  >
                    {cta}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Testimonials / Trust */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-8 border-t border-[var(--border-subtle)] pt-16 md:grid-cols-2 md:gap-12">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="editorial-panel rounded-2xl p-8"
              >
                <Quote size={20} className="text-[#C5A46D]" />
                <p className="font-display mt-4 text-2xl font-medium leading-snug text-[var(--text-primary)]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Deep Burgundy / Charcoal Closing Editorial Band */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#C5A46D]/25 bg-[#242424] px-8 py-14 text-[#FAF8F3] dark:bg-[#1A1A1E] sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A46D]/60 to-transparent" />
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
                  Join the Registry
                </p>
                <h2 className="font-display mt-3 text-3xl font-medium leading-tight sm:text-5xl">
                  Ready to stand by someone in their hour of need?
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/register"
                  className="rounded-full bg-[#650D1B] px-7 py-3.5 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-[#A6192E]"
                >
                  Register as Donor
                </Link>
                <Link
                  href="/founding"
                  className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-medium text-[#FAF8F3] transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
                >
                  Donate Funds
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
