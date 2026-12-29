'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Droplet, Mail, ChevronDown, UserRound, ArrowLeft } from 'lucide-react';
import Navber from './Navber';
import Footer from './Footer';

const labelCls = 'block text-[11px] font-semibold text-[var(--text-secondary)] mb-2 tracking-[0.14em] uppercase';
const selectCls =
  'w-full appearance-none pl-4 pr-10 py-3 bg-[var(--bg-canvas)] border border-[var(--border-subtle)] rounded-xl text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#650D1B] dark:focus:border-[#C5A46D] focus:bg-[var(--bg-surface)] focus:ring-4 focus:ring-[#650D1B]/10 transition-all duration-200 cursor-pointer disabled:opacity-40';

function DonorCard({ donor }) {
  return (
    <div className="editorial-panel editorial-panel-hover rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-4">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
          {donor.avatarUrl || donor.image || donor.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={donor.avatarUrl || donor.image || donor.avatar} alt={donor.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[var(--text-muted)]">
              <UserRound size={20} />
            </div>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-[var(--text-primary)]">{donor.name}</h3>
          <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
            <MapPin size={11} className="shrink-0 text-[#A6192E] dark:text-[#C5A46D]" />
            {donor.upazila}, {donor.district}
          </div>
        </div>
        <span className="font-mono ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#650D1B] text-xs font-semibold text-[#FAF8F3]">
          {donor.bloodGroup}
        </span>
      </div>

      <div className="flex items-center gap-2 truncate border-t border-[var(--border-subtle)] pt-3 text-sm text-[var(--text-secondary)]">
        <Mail size={13} className="shrink-0 text-[#C5A46D]" />
        <span className="truncate">{donor.email}</span>
      </div>
    </div>
  );
}

/**
 * Route: /search-donor (public)
 *
 * Search form: blood group, district, upazila, search button.
 * No donor data is shown by default — results only appear after the
 * visitor fills the form and clicks "Search". Reads from /api/donors
 * (Express endpoint), which filters the "users" collection server-side
 * to role in [Donor, Volunteer] && status === Active.
 */
export default function SearchDonorPage() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const [bloodGroup, setBloodGroup] = useState('');
  const [district, setDistrict] = useState('');
  const [upazila, setUpazila] = useState('');

  const [districtsInfo, setDistrictsInfo] = useState([]);
  const [upazilasInfo, setUpazilasInfo] = useState([]);
  const [filteredUpazilas, setFilteredUpazilas] = useState([]);
  const [locationLoading, setLocationLoading] = useState(true);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  // Load district/upazila reference data (needed to populate the selects)
  useEffect(() => {
    async function loadLocation() {
      try {
        const [dRes, uRes] = await Promise.all([
          fetch('/location/districts.json'),
          fetch('/location/upazilas.json'),
        ]);
        const dJson = await dRes.json();
        const uJson = await uRes.json();
        setDistrictsInfo(dJson[2].data);
        setUpazilasInfo(uJson[2].data);
      } catch (e) {
        console.error('Failed to load location data:', e);
      } finally {
        setLocationLoading(false);
      }
    }
    loadLocation();
  }, []);

  useEffect(() => {
    if (!district || !districtsInfo.length) {
      setFilteredUpazilas([]);
      setUpazila('');
      return;
    }
    const selected = districtsInfo.find((d) => d.name === district);
    if (!selected) return;
    setFilteredUpazilas(upazilasInfo.filter((u) => u.district_id === selected.id));
    setUpazila('');
  }, [district, districtsInfo, upazilasInfo]);

  async function handleSearch(e) {
    e.preventDefault();
    setLoading(true);
    setLoadError(false);
    setHasSearched(true);

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || '';
      const params = new URLSearchParams();
      if (bloodGroup) params.set('bloodGroup', bloodGroup);
      if (district) params.set('district', district);
      if (upazila) params.set('upazila', upazila);

      const res = await fetch(`${apiBase}/api/donors?${params.toString()}`);
      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }
      const data = await res.json();
      setDonors(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to search donors:', err);
      setDonors([]);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-300">
      <Navber />

      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="animate-reveal mb-10 flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
              Donor Registry
            </p>
            <h1 className="font-display mt-2 text-4xl font-medium tracking-tight text-[var(--text-primary)] sm:text-5xl">
              Search Donors
            </h1>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Locate verified voluntary donors and volunteers by blood group and district.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[#C5A46D] hover:text-[#650D1B] dark:hover:text-[#C5A46D]"
          >
            <ArrowLeft size={14} />
            Home
          </Link>
        </div>

        {/* Search form */}
        <form onSubmit={handleSearch} className="editorial-panel mb-12 rounded-3xl p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label className={labelCls}>Blood Group</label>
              <div className="relative">
                <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} className={selectCls}>
                  <option value="" className="bg-[var(--bg-surface)]">All groups</option>
                  {bloodGroups.map((g) => (
                    <option key={g} value={g} className="bg-[var(--bg-surface)]">{g}</option>
                  ))}
                </select>
                <Droplet size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A6192E] dark:text-[#C5A46D] pointer-events-none" />
              </div>
            </div>

            <div>
              <label className={labelCls}>District</label>
              <div className="relative">
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  disabled={locationLoading}
                  className={selectCls}
                >
                  <option value="" className="bg-[var(--bg-surface)]">
                    {locationLoading ? 'Loading…' : 'All districts'}
                  </option>
                  {districtsInfo.map((d) => (
                    <option key={d.id} value={d.name} className="bg-[var(--bg-surface)]">{d.name}</option>
                  ))}
                </select>
                <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
              </div>
            </div>

            <div>
              <label className={labelCls}>Upazila</label>
              <div className="relative">
                <select
                  value={upazila}
                  onChange={(e) => setUpazila(e.target.value)}
                  disabled={!district}
                  className={selectCls}
                >
                  <option value="" className="bg-[var(--bg-surface)]">
                    {!district ? 'Select district first' : 'All upazilas'}
                  </option>
                  {filteredUpazilas.map((u) => (
                    <option key={u.id} value={u.name} className="bg-[var(--bg-surface)]">{u.name}</option>
                  ))}
                </select>
                <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
              </div>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#650D1B] text-[#FAF8F3] text-sm font-medium shadow-[0_4px_14px_rgba(101,13,27,0.22)] hover:bg-[#A6192E] transition-all duration-200 disabled:opacity-50"
              >
                <Search size={15} />
                {loading ? 'Searching…' : 'Search Registry'}
              </button>
            </div>
          </div>
        </form>

        {/* Results — nothing shown until a search has been performed */}
        {!hasSearched ? null : loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-36 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] animate-pulse" />
            ))}
          </div>
        ) : loadError ? (
          <div className="editorial-panel rounded-2xl border-[#A6192E]/30 px-6 py-16 text-center">
            <UserRound size={28} className="mx-auto mb-3 text-[#A6192E]" />
            <p className="text-sm text-[var(--text-secondary)]">
              Couldn&apos;t load donors. Check that the API server is running and reachable.
            </p>
          </div>
        ) : donors.length === 0 ? (
          <div className="editorial-panel rounded-2xl px-6 py-16 text-center">
            <UserRound size={28} className="mx-auto mb-3 text-[#C5A46D]" />
            <p className="text-sm text-[var(--text-secondary)]">No donors match your search.</p>
          </div>
        ) : (
          <>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {donors.length} donor{donors.length !== 1 ? 's' : ''} found
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {donors.map((donor) => (
                <DonorCard key={donor._id} donor={donor} />
              ))}
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}