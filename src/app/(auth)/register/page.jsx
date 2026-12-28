'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
      User,
      Mail,
      Lock,
      Eye,
      EyeOff,
      Phone,
      ArrowRight,
      ShieldCheck,
      ChevronDown,
      Upload,
      Image as ImageIcon,
} from 'lucide-react';
import Image from 'next/image';
import { authClient } from '@/lib/auth-client';
import toast from 'react-hot-toast';

// JSON files live in /public/location/ — served as static assets, not importable via ES modules.
// We fetch them at runtime in a useEffect below.

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// ─── Avatar upload helper ────────────────────────────────────────────────────
const IMGBB_KEY = process.env.NEXT_PUBLIC_IMAGEDB_API_KEY;

async function uploadToImgBB(file) {
      if (!IMGBB_KEY) throw new Error('ImageBB API key is not configured.');
      const body = new FormData();
      body.append('image', file);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, {
            method: 'POST',
            body,
      });
      const json = await res.json();
      if (!json.success) throw new Error('ImageBB upload failed.');
      return json.data.url;
}
// ────────────────────────────────────────────────────────────────────────────

const RegisterPage = () => {
      const router = useRouter();
      const fileInputRef = useRef(null);
      const previewUrlRef = useRef(null);

      const [formData, setFormData] = useState({
            fullName: '',
            email: '',
            password: '',
            confirmPassword: '',
            bloodGroup: '',
            phone: '',
            district: '',
            upazila: '',
            avatarUrl: '',
      });

      const [showPassword, setShowPassword] = useState(false);
      const [showConfirmPassword, setShowConfirmPassword] = useState(false);
      const [agreeTerms, setAgreeTerms] = useState(false);
      const [error, setError] = useState('');
      const [loading, setLoading] = useState(false);
      const [focusedField, setFocusedField] = useState(null);

      // Avatar
      const [avatarPreview, setAvatarPreview] = useState(null);
      const [avatarUploading, setAvatarUploading] = useState(false);

      // Location data fetched from /public/location/
      const [districtsInfo, setDistrictsInfo] = useState([]);
      const [upazilasInfo, setUpazilasInfo] = useState([]);
      const [locationLoading, setLocationLoading] = useState(true);

      // Filtered upazilas for selected district
      const [filteredUpazilas, setFilteredUpazilas] = useState([]);

      // ── Revoke preview object-URL on unmount ─────────────────────────────────
      useEffect(() => {
            return () => {
                  if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
            };
      }, []);

      // ── Fetch location JSON from /public/location/ ───────────────────────────
      useEffect(() => {
            async function loadLocation() {
                  try {
                        const [dRes, uRes] = await Promise.all([
                              fetch('/location/districts.json'),
                              fetch('/location/upazilas.json'),
                        ]);
                        const dJson = await dRes.json();
                        const uJson = await uRes.json();
                        // Each JSON file is an array; index 2 contains { data: [...] }
                        setDistrictsInfo(dJson[2].data);
                        setUpazilasInfo(uJson[2].data);
                  } catch (e) {
                        console.error('Failed to load location data:', e);
                        toast.error('Could not load location data. Please refresh the page.');
                  } finally {
                        setLocationLoading(false);
                  }
            }
            loadLocation();
      }, []);

      // ── Filter upazilas whenever district changes ────────────────────────────
      useEffect(() => {
            if (!formData.district) {
                  setFilteredUpazilas([]);
                  setFormData((prev) => ({ ...prev, upazila: '' }));
                  return;
            }
            const selectedDistrict = districtsInfo.find((d) => d.name === formData.district);
            if (!selectedDistrict) return;
            const upazilas = upazilasInfo.filter((u) => u.district_id === selectedDistrict.id);
            setFilteredUpazilas(upazilas);
            setFormData((prev) =>
                  upazilas.find((u) => u.name === prev.upazila)
                        ? prev
                        : { ...prev, upazila: '' }
            );
      }, [formData.district, districtsInfo, upazilasInfo]);

      const handleChange = (e) => {
            setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
            setError('');
      };

      // ── Avatar upload ────────────────────────────────────────────────────────
      const handleAvatarChange = async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;

            if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
            const previewUrl = URL.createObjectURL(file);
            previewUrlRef.current = previewUrl;

            setAvatarPreview(previewUrl);
            setAvatarUploading(true);
            setError('');

            try {
                  const url = await uploadToImgBB(file);
                  setFormData((prev) => ({ ...prev, avatarUrl: url }));
            } catch {
                  setError('Avatar upload failed. Please try again.');
                  setAvatarPreview(null);
                  setFormData((prev) => ({ ...prev, avatarUrl: '' }));
            } finally {
                  setAvatarUploading(false);
            }
      };

      // ── Form submit ──────────────────────────────────────────────────────────
      const handleSubmit = async (e) => {
            e.preventDefault();
            setError('');

            if (avatarUploading) {
                  setError('Please wait for the avatar to finish uploading.');
                  return;
            }

            const { fullName, email, password, confirmPassword, bloodGroup, district, upazila } = formData;

            if (!fullName || !email || !password || !confirmPassword || !bloodGroup || !district || !upazila) {
                  setError('Please fill in all required fields.');
                  return;
            }
            if (password.length < 8) {
                  setError('Password must be at least 8 characters.');
                  return;
            }
            if (password !== confirmPassword) {
                  setError('Passwords do not match.');
                  return;
            }
            if (!agreeTerms) {
                  setError('You must agree to the Terms and Privacy Policy.');
                  return;
            }

            setLoading(true);
            try {
                  const { error: signUpError } = await authClient.signUp.email({
                        email: formData.email,
                        password: formData.password,
                        name: formData.fullName,
                        image: formData.avatarUrl || undefined,
                        bloodGroup: formData.bloodGroup,
                        district: formData.district,
                        upazila: formData.upazila,
                        phone: formData.phone || undefined,
                        // role defaults to "donor" on the server
                  });

                  if (signUpError) {
                        setError(signUpError.message || 'Registration failed. Please try again.');
                        toast.error(signUpError.message || 'Registration failed.');
                        return;
                  }

                  toast.success('Account created! Welcome to BloodBridge.');
                  router.push('/dashboard');
            } catch (err) {
                  console.error('Unexpected registration error:', err);
                  setError('Something went wrong. Please try again.');
            } finally {
                  setLoading(false);
            }
      };

      // ── Shared class helpers ─────────────────────────────────────────────────
      const inputCls =
            'w-full pl-11 pr-4 py-3 bg-[#FAF7F2]/60 border border-[#141619]/12 rounded-xl text-sm text-[#141619] placeholder-[#8C867C] focus:outline-none focus:border-[#6E1423] focus:bg-white focus:ring-4 focus:ring-[#6E1423]/10 transition-all duration-200';

      const iconCls = (field) =>
            `absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${focusedField === field ? 'text-[#6E1423]' : 'text-[#8C867C]'
            }`;

      const labelCls = 'block text-[11px] font-semibold text-[#5B5750] mb-2 tracking-[0.14em] uppercase';

      const selectCls =
            'w-full appearance-none pl-4 pr-10 py-3 bg-[#FAF7F2]/60 border border-[#141619]/12 rounded-xl text-sm text-[#141619] focus:outline-none focus:border-[#6E1423] focus:bg-white focus:ring-4 focus:ring-[#6E1423]/10 transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';

      return (
            <div className="min-h-screen bg-[#FAF7F2] text-[#141619]">
                  <div className="relative mx-auto max-w-xl px-4 sm:px-6 py-12 lg:py-16">
                        <div className="mb-8">
                              <Link
                                    href="/"
                                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5B5750] transition-colors hover:text-[#6E1423]"
                              >
                                    ← Back to Home
                              </Link>
                        </div>

                        <div className="editorial-panel animate-reveal rounded-3xl p-7 sm:p-10">
                              <div className="mb-8">
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B8965A]">
                                          Donor Registration
                                    </p>
                                    <h2 className="font-display mt-1.5 text-4xl font-medium text-[#141619] tracking-tight">Create Account</h2>
                                    <p className="text-[#5B5750] text-sm mt-1.5">Join the verified voluntary donor network.</p>
                              </div>

                              <form onSubmit={handleSubmit} className="space-y-5">

                                    {/* Avatar */}
                                    <div>
                                          <label className={labelCls}>
                                                Avatar <span className="text-[#8C867C] font-normal normal-case">(optional)</span>
                                          </label>
                                          <div className="flex items-center gap-4">
                                                <div className="relative w-16 h-16 rounded-full border border-dashed border-[#141619]/20 bg-[#FAF7F2] flex items-center justify-center overflow-hidden group cursor-pointer hover:border-[#6E1423] transition-colors">
                                          {avatarPreview ? (
                                                <img src={avatarPreview} alt="Preview" className="w-full h-full object-cover" />
                                          ) : (
                                                <ImageIcon size={22} className="text-[#8C867C] group-hover:text-[#6E1423] transition-colors" />
                                          )}
                                          <input
                                                type="file"
                                                accept="image/*"
                                                ref={fileInputRef}
                                                onChange={handleAvatarChange}
                                                className="absolute inset-0 opacity-0 cursor-pointer"
                                                disabled={avatarUploading}
                                          />
                                    </div>
                                    <div className="flex flex-col">
                                          <button
                                                type="button"
                                                onClick={() => fileInputRef.current?.click()}
                                                disabled={avatarUploading}
                                                className="text-xs font-semibold text-[#6E1423] hover:text-[#4F0D18] transition-colors flex items-center gap-1.5 disabled:opacity-50"
                                          >
                                                <Upload size={14} />
                                                {avatarUploading ? 'Uploading…' : 'Choose Image'}
                                          </button>
                                          <p className="text-[11px] text-[#8C867C] mt-1">JPG, PNG · up to 5 MB</p>
                                          {avatarUploading && (
                                                <p className="text-[11px] text-[#B8965A] mt-1 animate-pulse">Uploading avatar…</p>
                                          )}
                                          {!avatarUploading && formData.avatarUrl && (
                                                <p className="text-[11px] text-emerald-700 mt-1">✓ Avatar uploaded</p>
                                          )}
                                    </div>
                              </div>
                        </div>

                        {/* Full Name */}
                        <div>
                              <label className={labelCls}>Full Name</label>
                              <div className="relative">
                                    <User size={18} className={iconCls('name')} />
                                    <input
                                          type="text"
                                          name="fullName"
                                          required
                                          onFocus={() => setFocusedField('name')}
                                          onBlur={() => setFocusedField(null)}
                                          value={formData.fullName}
                                          onChange={handleChange}
                                          placeholder="John Doe"
                                          className={inputCls}
                                    />
                              </div>
                        </div>

                        {/* Email */}
                        <div>
                              <label className={labelCls}>Email Address</label>
                              <div className="relative">
                                    <Mail size={18} className={iconCls('email')} />
                                    <input
                                          type="email"
                                          name="email"
                                          required
                                          onFocus={() => setFocusedField('email')}
                                          onBlur={() => setFocusedField(null)}
                                          value={formData.email}
                                          onChange={handleChange}
                                          placeholder="you@example.com"
                                          className={inputCls}
                                    />
                              </div>
                        </div>

                        {/* Blood Group & District */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                              <div>
                                    <label className={labelCls}>Blood Group</label>
                                    <div className="relative">
                                          <select
                                                name="bloodGroup"
                                                required
                                                onFocus={() => setFocusedField('blood')}
                                                onBlur={() => setFocusedField(null)}
                                                value={formData.bloodGroup}
                                                onChange={handleChange}
                                                className={selectCls}
                                          >
                                                <option value="" disabled className="bg-white text-[#8C867C]">Select group</option>
                                                {bloodGroups.map((g) => (
                                                      <option key={g} value={g} className="bg-white text-[#141619]">{g}</option>
                                                ))}
                                          </select>
                                          <ChevronDown size={18} className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors duration-200 ${focusedField === 'blood' ? 'text-[#6E1423]' : 'text-[#8C867C]'}`} />
                                    </div>
                              </div>

                              <div>
                                    <label className={labelCls}>District</label>
                                    <div className="relative">
                                          <select
                                                name="district"
                                                required
                                                onFocus={() => setFocusedField('district')}
                                                onBlur={() => setFocusedField(null)}
                                                value={formData.district}
                                                onChange={handleChange}
                                                disabled={locationLoading}
                                                className={selectCls}
                                          >
                                                <option value="" disabled className="bg-white text-[#8C867C]">
                                                      {locationLoading ? 'Loading…' : 'Select district'}
                                                </option>
                                                {districtsInfo.map((d) => (
                                                      <option key={d.id} value={d.name} className="bg-white text-[#141619]">{d.name}</option>
                                                ))}
                                          </select>
                                          <ChevronDown size={18} className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors duration-200 ${focusedField === 'district' ? 'text-[#6E1423]' : 'text-[#8C867C]'}`} />
                                    </div>
                              </div>
                        </div>

                        {/* Upazila & Phone */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                              <div>
                                    <label className={labelCls}>Upazila</label>
                                    <div className="relative">
                                          <select
                                                name="upazila"
                                                required
                                                onFocus={() => setFocusedField('upazila')}
                                                onBlur={() => setFocusedField(null)}
                                                value={formData.upazila}
                                                onChange={handleChange}
                                                disabled={!formData.district || locationLoading}
                                                className={selectCls}
                                          >
                                                <option value="" disabled className="bg-white text-[#8C867C]">
                                                      {!formData.district ? 'Select district first' : 'Select upazila'}
                                                </option>
                                                {filteredUpazilas.map((u) => (
                                                      <option key={u.id} value={u.name} className="bg-white text-[#141619]">{u.name}</option>
                                                ))}
                                          </select>
                                          <ChevronDown size={18} className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors duration-200 ${focusedField === 'upazila' ? 'text-[#6E1423]' : 'text-[#8C867C]'}`} />
                                    </div>
                              </div>

                              <div>
                                    <label className={labelCls}>
                                          Phone <span className="text-[#8C867C] font-normal normal-case">(optional)</span>
                                    </label>
                                    <div className="relative">
                                          <Phone size={18} className={iconCls('phone')} />
                                          <input
                                                type="tel"
                                                name="phone"
                                                onFocus={() => setFocusedField('phone')}
                                                onBlur={() => setFocusedField(null)}
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="+880 1XXX-XXXXXX"
                                                className={inputCls}
                                          />
                                    </div>
                              </div>
                        </div>

                        {/* Password & Confirm Password */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                              <div>
                                    <label className={labelCls}>Password</label>
                                    <div className="relative">
                                          <Lock size={18} className={iconCls('pass')} />
                                          <input
                                                type={showPassword ? 'text' : 'password'}
                                                name="password"
                                                required
                                                minLength={8}
                                                onFocus={() => setFocusedField('pass')}
                                                onBlur={() => setFocusedField(null)}
                                                value={formData.password}
                                                onChange={handleChange}
                                                placeholder="Min. 8 characters"
                                                className={`${inputCls} pr-11`}
                                          />
                                          <button
                                                type="button"
                                                onClick={() => setShowPassword((v) => !v)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                          >
                                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                          </button>
                                    </div>
                              </div>

                              <div>
                                    <label className={labelCls}>Confirm Password</label>
                                    <div className="relative">
                                          <Lock size={18} className={iconCls('cpass')} />
                                          <input
                                                type={showConfirmPassword ? 'text' : 'password'}
                                                name="confirmPassword"
                                                required
                                                onFocus={() => setFocusedField('cpass')}
                                                onBlur={() => setFocusedField(null)}
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                placeholder="Repeat password"
                                                className={`${inputCls} pr-11`}
                                          />
                                          <button
                                                type="button"
                                                onClick={() => setShowConfirmPassword((v) => !v)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                                                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                          >
                                                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                          </button>
                                    </div>
                              </div>
                        </div>

                        {/* Terms */}
                        <div className="flex items-start gap-3 pt-2">
                              <div className="relative flex items-center justify-center mt-0.5">
                                    <input
                                          type="checkbox"
                                          id="terms"
                                          checked={agreeTerms}
                                          onChange={(e) => setAgreeTerms(e.target.checked)}
                                          className="peer appearance-none w-4 h-4 border border-[#141619]/25 rounded bg-white checked:bg-[#6E1423] checked:border-[#6E1423] transition-colors cursor-pointer"
                                    />
                                    <ShieldCheck size={12} className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" />
                              </div>
                              <label htmlFor="terms" className="text-sm text-[#5B5750] cursor-pointer">
                                    I agree to BloodBridge&apos;s{' '}
                                    <Link href="/terms" className="text-[#6E1423] hover:text-[#4F0D18] font-medium transition-colors underline underline-offset-2">Terms</Link>
                                    {' '}and{' '}
                                    <Link href="/privacy" className="text-[#6E1423] hover:text-[#4F0D18] font-medium transition-colors underline underline-offset-2">Privacy Policy</Link>.
                              </label>
                        </div>

                        {/* Error banner */}
                        {error && (
                              <div className="p-3 text-sm bg-[#F8EFF1] border border-[#6E1423]/20 rounded-xl text-[#6E1423] text-center flex items-center justify-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#6E1423] flex-shrink-0" />
                                    {error}
                              </div>
                        )}

                        {/* Submit */}
                        <button
                              type="submit"
                              disabled={loading || avatarUploading}
                              className="w-full flex items-center justify-center gap-2 bg-[#6E1423] hover:bg-[#4F0D18] text-[#FAF7F2] font-medium py-3.5 rounded-full shadow-[0_4px_14px_rgba(110,20,35,0.2)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                        >
                              {loading ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              ) : avatarUploading ? (
                                    <>
                                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                          Uploading avatar…
                                    </>
                              ) : (
                                    <>
                                          Create Account
                                          <ArrowRight size={17} className="ml-1" />
                                    </>
                              )}
                        </button>
                  </form>

                  <p className="text-center text-sm text-[#5B5750] mt-8 border-t border-[#141619]/[0.08] pt-6">
                        Already have an account?{' '}
                        <Link
                              href="/login"
                              className="text-[#6E1423] font-semibold hover:text-[#4F0D18] transition-colors underline decoration-[#6E1423]/30 underline-offset-4"
                        >
                              Sign in here
                        </Link>
                  </p>
                        </div>
                  </div>
            </div>

      );
};

export default RegisterPage;