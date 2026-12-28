'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Droplet, Mail, ChevronDown, UserRound, ArrowLeft } from 'lucide-react';
import Navber from './Navber';
import Footer from './Footer';

const labelCls = 'block text-[11px] font-semibold text-[#5B5750] mb-2 tracking-[0.14em] uppercase';
const selectCls =
  'w-full appearance-none pl-4 pr-10 py-3 bg-[#FAF7F2]/60 border border-[#141619]/12 rounded-xl text-sm text-[#141619] focus:outline-none focus:border-[#6E1423] focus:bg-white focus:ring-4 focus:ring-[#6E1423]/10 transition-all duration-200 cursor-pointer disabled:opacity-40';

function DonorCard({ donor }) {
  return (
    <div className="editorial-panel editorial-panel-hover rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-4">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#141619]/12 bg-[#FAF7F2]">
          {donor.avatarUrl || donor.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={donor.avatarUrl || donor.image} alt={donor.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[#8C867C]">
              <UserRound size={20} />
            </div>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-[#141619]">{donor.name}</h3>
          <div className="flex items-center gap-1.5 text-xs text-[#5B5750]">
            <MapPin size={11} className="shrink-0 text-[#6E1423]" />
            {donor.upazila}, {donor.district}
          </div>
        </div>
        <span className="font-mono ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#6E1423] text-xs font-semibold text-[#FAF7F2]">
          {donor.bloodGroup}
        </span>
      </div>

      <div className="flex items-center gap-2 truncate border-t border-[#141619]/[0.07] pt-3 text-sm text-[#5B5750]">
        <Mail size={13} className="shrink-0 text-[#B8965A]" />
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
    <div className="min-h-screen bg-[#FAF7F2] text-[#141619]">
      <Navber />

      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="animate-reveal mb-10 flex flex-col justify-between gap-6 border-b border-[#141619]/10 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B8965A]">
              Donor Registry
            </p>
            <h1 className="font-display mt-2 text-4xl font-medium tracking-tight text-[#141619] sm:text-5xl">
              Search Donors
            </h1>
            <p className="mt-3 text-base text-[#5B5750]">
              Locate verified voluntary donors and volunteers by blood group and district.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#141619]/15 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141619] transition-colors hover:border-[#6E1423] hover:text-[#6E1423]"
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
                  <option value="" className="bg-white">All groups</option>
                  {bloodGroups.map((g) => (
                    <option key={g} value={g} className="bg-white">{g}</option>
                  ))}
                </select>
                <Droplet size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6E1423] pointer-events-none" />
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
                  <option value="" className="bg-white">
                    {locationLoading ? 'Loading…' : 'All districts'}
                  </option>
                  {districtsInfo.map((d) => (
                    <option key={d.id} value={d.name} className="bg-white">{d.name}</option>
                  ))}
                </select>
                <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C867C] pointer-events-none" />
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
                  <option value="" className="bg-white">
                    {!district ? 'Select district first' : 'All upazilas'}
                  </option>
                  {filteredUpazilas.map((u) => (
                    <option key={u.id} value={u.name} className="bg-white">{u.name}</option>
                  ))}
                </select>
                <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C867C] pointer-events-none" />
              </div>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#6E1423] text-[#FAF7F2] text-sm font-medium shadow-[0_4px_14px_rgba(110,20,35,0.2)] hover:bg-[#4F0D18] transition-all duration-200 disabled:opacity-50"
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
              <div key={i} className="h-36 rounded-2xl border border-[#141619]/[0.08] bg-white animate-pulse" />
            ))}
          </div>
        ) : loadError ? (
          <div className="editorial-panel rounded-2xl border-[#6E1423]/25 px-6 py-16 text-center">
            <UserRound size={28} className="mx-auto mb-3 text-[#6E1423]" />
            <p className="text-sm text-[#5B5750]">
              Couldn&apos;t load donors. Check that the API server is running and reachable.
            </p>
          </div>
        ) : donors.length === 0 ? (
          <div className="editorial-panel rounded-2xl px-6 py-16 text-center">
            <UserRound size={28} className="mx-auto mb-3 text-[#B8965A]" />
            <p className="text-sm text-[#5B5750]">No donors match your search.</p>
          </div>
        ) : (
          <>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8C867C]">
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