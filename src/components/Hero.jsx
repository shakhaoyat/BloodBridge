"use client";

import Link from "next/link";
import { ArrowRight, Droplet, Search, ShieldCheck } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <div className="animate-reveal inline-flex items-center gap-2.5 border-b border-[#C5A46D]/70 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#650D1B] dark:text-[#C5A46D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A6192E] dark:bg-[#C5A46D]" />
              <span>Voluntary Blood Network · Bangladesh</span>
            </div>

            <h1 className="font-display animate-reveal-delay-1 mt-7 text-5xl font-medium leading-[1.03] tracking-[-0.02em] text-[var(--text-primary)] sm:text-6xl lg:text-[4.5rem]">
              Every drop,
              <br />
              <span className="italic text-[#650D1B] dark:text-[#C5A46D]">
                a quiet promise
              </span>{" "}
              of life.
            </h1>

            <p className="animate-reveal-delay-2 mt-7 max-w-xl text-base leading-[1.75] text-[var(--text-secondary)] sm:text-lg">
              BloodBridge connects verified voluntary blood donors with families
              facing urgent medical need—combining clinical clarity, rapid
              coordination, and human dignity.
            </p>

            <div className="animate-reveal-delay-2 mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#650D1B] px-8 py-4 text-sm font-medium tracking-wide text-[#FAF8F3] shadow-[0_6px_20px_rgba(101,13,27,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A6192E]"
              >
                Become a Donor
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/search-donor"
                className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-8 py-4 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C5A46D] hover:text-[#650D1B] dark:hover:text-[#C5A46D]"
              >
                <Search size={15} className="text-[#A6192E] dark:text-[#C5A46D]" />
                Search Donors
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-[var(--border-subtle)] pt-7 text-xs font-medium text-[var(--text-secondary)]">
              <div className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#650D1B] dark:text-[#C5A46D]" />
                <span>Verified Donor Registry</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplet size={15} className="text-[#C5A46D]" />
                <span>All 8 Blood Groups Covered</span>
              </div>
            </div>
          </div>

          {/* Right cinematic editorial plate with clip-path reveal & heartbeat emblem */}
          <div className="animate-clip-reveal lg:col-span-5">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#C5A46D]/25 bg-[#242424] p-8 text-[#FAF8F3] shadow-[0_24px_60px_-15px_rgba(36,36,36,0.32)] dark:bg-[#1A1A1E] sm:p-10">
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A46D]/70 to-transparent" />

              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
                  Clinical Standard
                </span>
                <span className="inline-flex items-center gap-2 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  24/7 Active
                </span>
              </div>

              <div className="my-10 flex flex-col items-center text-center">
                <div className="animate-heartbeat flex h-20 w-20 items-center justify-center rounded-full border border-[#C5A46D]/40 bg-[#650D1B]/80 text-[#FAF8F3]">
                  <Droplet size={30} strokeWidth={1.5} className="text-[#C5A46D]" />
                </div>

                <h2 className="font-display mt-6 text-3xl font-medium tracking-tight text-[#FAF8F3]">
                  One Unit. Three Lives.
                </h2>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
                  Every voluntary donation is coordinated directly with hospitals
                  and families—never commercialized, always free.
                </p>
              </div>

              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-6 text-center">
                <div className="px-2">
                  <p className="font-display text-2xl font-medium text-[#FAF8F3]">24/7</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
                    Dispatch
                  </p>
                </div>
                <div className="px-2">
                  <p className="font-display text-2xl font-medium text-[#C5A46D]">100%</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
                    Voluntary
                  </p>
                </div>
                <div className="px-2">
                  <p className="font-display text-2xl font-medium text-[#FAF8F3]">64</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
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
