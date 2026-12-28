'use client';

import { useEffect, useState } from 'react';
import { Pencil, Save, ChevronDown, Upload, ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const labelCls = 'block text-[11px] font-semibold text-[#5B5750] mb-2 tracking-[0.14em] uppercase';
const inputCls =
  'w-full px-4 py-3 bg-[#FAF7F2]/60 border border-[#141619]/12 rounded-xl text-sm text-[#141619] placeholder-[#8C867C] focus:outline-none focus:border-[#6E1423] focus:bg-white focus:ring-4 focus:ring-[#6E1423]/10 transition-all duration-200 disabled:opacity-65 disabled:cursor-not-allowed disabled:bg-[#F3EDE2]/60';
const selectCls =
  'w-full appearance-none pl-4 pr-10 py-3 bg-[#FAF7F2]/60 border border-[#141619]/12 rounded-xl text-sm text-[#141619] focus:outline-none focus:border-[#6E1423] focus:bg-white focus:ring-4 focus:ring-[#6E1423]/10 transition-all duration-200 disabled:opacity-65 disabled:cursor-not-allowed disabled:bg-[#F3EDE2]/60';

/**
 * user: { name, email, avatar, bloodGroup, district, upazila }
 * onSave: async (updatedFields) => void
 */
export default function ProfileForm({ user, onSave }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    avatar: user?.avatar || user?.image || user?.avatarUrl || '',
    bloodGroup: user?.bloodGroup || '',
    district: user?.district || '',
    upazila: user?.upazila || '',
  });
  const [districtsInfo, setDistrictsInfo] = useState([]);
  const [upazilasInfo, setUpazilasInfo] = useState([]);
  const [filteredUpazilas, setFilteredUpazilas] = useState([]);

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
      }
    }
    loadLocation();
  }, []);

  useEffect(() => {
    if (!form.district || !districtsInfo.length) return;
    const selected = districtsInfo.find((d) => d.name === form.district);
    if (!selected) return;
    setFilteredUpazilas(upazilasInfo.filter((u) => u.district_id === selected.id));
  }, [form.district, districtsInfo, upazilasInfo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value, ...(name === 'district' ? { upazila: '' } : {}) }));
  };

  const handleEditToggle = () => setEditing(true);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
      toast.success('Profile updated.');
      setEditing(false);
    } catch (err) {
      console.error(err);
      toast.error(err?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl animate-reveal">
      <div className="mb-6 flex items-end justify-between border-b border-[#141619]/10 pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8965A]">
            Account
          </p>
          <h1 className="font-display mt-1 text-4xl font-medium tracking-tight text-[#141619]">My Profile</h1>
          <p className="mt-1 text-sm text-[#5B5750]">View and update your account information.</p>
        </div>
        {!editing && (
          <button
            type="button"
            onClick={handleEditToggle}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#141619]/15 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#141619] hover:border-[#6E1423] hover:text-[#6E1423] transition-colors"
          >
            <Pencil size={13} />
            Edit
          </button>
        )}
      </div>

      <form
        onSubmit={handleSave}
        className="editorial-panel space-y-6 rounded-3xl p-6 sm:p-8"
      >
        {/* Avatar */}
        <div className="flex items-center gap-4 border-b border-[#141619]/[0.07] pb-6">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border border-[#141619]/12 bg-[#FAF7F2] flex items-center justify-center">
            {form.avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={form.avatar} alt={form.name} className="w-full h-full object-cover" />
            ) : (
              <ImageIcon size={22} className="text-[#8C867C]" />
            )}
          </div>
          <div>
            <p className="font-display text-2xl font-medium text-[#141619]">{form.name || 'Your name'}</p>
            <p className="text-xs text-[#5B5750]">{user?.email}</p>
          </div>
        </div>

        {/* Name */}
        <div>
          <label className={labelCls}>Full Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            disabled={!editing}
            className={inputCls}
          />
        </div>

        {/* Email - never editable */}
        <div>
          <label className={labelCls}>Email Address</label>
          <input type="text" value={user?.email || ''} disabled className={inputCls} />
        </div>

        {/* Blood group + district */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelCls}>Blood Group</label>
            <div className="relative">
              <select
                name="bloodGroup"
                value={form.bloodGroup}
                onChange={handleChange}
                disabled={!editing}
                className={selectCls}
              >
                <option value="" disabled className="bg-white">Select group</option>
                {bloodGroups.map((g) => (
                  <option key={g} value={g} className="bg-white">{g}</option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C867C] pointer-events-none" />
            </div>
          </div>
          <div>
            <label className={labelCls}>District</label>
            <div className="relative">
              <select
                name="district"
                value={form.district}
                onChange={handleChange}
                disabled={!editing}
                className={selectCls}
              >
                <option value="" disabled className="bg-white">Select district</option>
                {districtsInfo.map((d) => (
                  <option key={d.id} value={d.name} className="bg-white">{d.name}</option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C867C] pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Upazila */}
        <div>
          <label className={labelCls}>Upazila</label>
          <div className="relative">
            <select
              name="upazila"
              value={form.upazila}
              onChange={handleChange}
              disabled={!editing || !form.district}
              className={selectCls}
            >
              <option value="" disabled className="bg-white">
                {!form.district ? 'Select district first' : 'Select upazila'}
              </option>
              {filteredUpazilas.map((u) => (
                <option key={u.id} value={u.name} className="bg-white">{u.name}</option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C867C] pointer-events-none" />
          </div>
        </div>

        {editing && (
          <button
            type="submit"
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 bg-[#6E1423] hover:bg-[#4F0D18] text-[#FAF7F2] font-medium py-3.5 rounded-full shadow-[0_4px_14px_rgba(110,20,35,0.2)] transition-all duration-200 disabled:opacity-70"
          >
            {saving ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Save size={16} />
                Save Changes
              </>
            )}
          </button>
        )}
      </form>
    </div>
  );
}