"use client";

import Link from "next/link";
import { ArrowRight, Droplet, Search, ShieldCheck } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] text-[#141619]">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial column */}
          <div className="animate-reveal lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 border-b border-[#B8965A]/60 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6E1423]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6E1423]" />
              <span>Voluntary Blood Network · Bangladesh</span>
            </div>

            <h1 className="font-display mt-7 text-5xl font-medium leading-[1.03] tracking-[-0.02em] text-[#141619] sm:text-6xl lg:text-[4.5rem]">
              Every drop,
              <br />
              <span className="italic text-[#6E1423]">a quiet promise</span> of life.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-[1.75] text-[#5B5750] sm:text-lg">
              BloodBridge connects verified voluntary blood donors with families
              facing urgent medical need—combining clinical clarity, rapid
              coordination, and human dignity.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#6E1423] px-8 py-4 text-sm font-medium tracking-wide text-[#FAF7F2] shadow-[0_6px_20px_rgba(110,20,35,0.2)] transition-all duration-300 hover:bg-[#4F0D18]"
              >
                Become a Donor
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/search-donor"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#141619]/15 bg-white px-8 py-4 text-sm font-medium text-[#141619] transition-all duration-300 hover:border-[#6E1423]/40 hover:text-[#6E1423]"
              >
                <Search size={15} className="text-[#6E1423]" />
                Search Donors
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-[#141619]/[0.09] pt-7 text-xs font-medium text-[#5B5750]">
              <div className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#6E1423]" />
                <span>Verified Donor Registry</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplet size={15} className="text-[#B8965A]" />
                <span>All 8 Blood Groups Covered</span>
              </div>
            </div>
          </div>

          {/* Right cinematic charcoal & burgundy editorial plate */}
          <div className="animate-reveal-delay-1 lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#141619]/15 bg-[#141619] p-8 text-[#FAF7F2] shadow-[0_24px_60px_-15px_rgba(20,22,25,0.28)] sm:p-10">
              {/* Subtle top champagne hairline */}
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#B8965A]/60 to-transparent" />

              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6B884]">
                  Clinical Standard
                </span>
                <span className="inline-flex items-center gap-2 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  24/7 Active
                </span>
              </div>

              <div className="my-10 flex flex-col items-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#B8965A]/35 bg-[#4F0D18]/60 text-[#FAF7F2]">
                  <Droplet size={30} strokeWidth={1.5} className="text-[#D6B884]" />
                </div>

                <h2 className="font-display mt-6 text-3xl font-medium tracking-tight text-[#FAF7F2]">
                  One Unit. Three Lives.
                </h2>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">
                  Every voluntary donation is coordinated directly with hospitals
                  and families—never commercialized, always free.
                </p>
              </div>

              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-6 text-center">
                <div className="px-2">
                  <p className="font-display text-2xl font-medium text-[#FAF7F2]">24/7</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
                    Dispatch
                  </p>
                </div>
                <div className="px-2">
                  <p className="font-display text-2xl font-medium text-[#D6B884]">100%</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
                    Voluntary
                  </p>
                </div>
                <div className="px-2">
                  <p className="font-display text-2xl font-medium text-[#FAF7F2]">64</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
                    Districts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
