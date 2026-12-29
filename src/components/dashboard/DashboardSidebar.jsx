'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  User,
  Droplet,
  PlusCircle,
  Users,
  ListChecks,
  Menu,
  X,
  LogOut,
  ArrowLeft,
} from 'lucide-react';
import Image from 'next/image';
import { ThemeToggle } from '../ThemeProvider';

const NAV_BY_ROLE = {
  donor: [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'My Donation Requests', href: '/dashboard/my-donation-requests', icon: Droplet },
    { label: 'Create Request', href: '/dashboard/create-donation-request', icon: PlusCircle },
    { label: 'Profile', href: '/dashboard/profile', icon: User },
  ],
  volunteer: [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'All Blood Requests', href: '/dashboard/all-blood-donation-request', icon: Droplet },
    { label: 'Profile', href: '/dashboard/profile', icon: User },
  ],
  admin: [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'All Users', href: '/dashboard/all-users', icon: Users },
    { label: 'All Blood Requests', href: '/dashboard/all-blood-donation-request', icon: ListChecks },
    { label: 'Profile', href: '/dashboard/profile', icon: User },
  ],
};

const ROLE_BADGE = {
  donor: 'Donor',
  volunteer: 'Volunteer',
  admin: 'Admin',
};

function NavLink({ item, active, onClick }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={`group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
        active
          ? 'bg-[#650D1B] text-[#FAF8F3] shadow-sm'
          : 'text-white/65 hover:bg-white/[0.06] hover:text-[#FAF8F3]'
      }`}
    >
      <Icon
        size={17}
        className={active ? 'text-[#C5A46D]' : 'text-white/45 group-hover:text-[#C5A46D] transition-colors'}
      />
      <span>{item.label}</span>
    </Link>
  );
}

export default function DashboardSidebar({ role = 'donor', userName = '', userAvatar = '', onLogout }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const normalizedRole = (role || 'donor').toLowerCase();
  const navItems = NAV_BY_ROLE[normalizedRole] || NAV_BY_ROLE.donor;

  const SidebarContent = (
    <div className="flex h-full flex-col border-r border-white/10 bg-[#242424] text-[#FAF8F3] dark:bg-[#141417]">
      {/* Brand + Theme Toggle */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="BloodBridge Logo"
            width={180}
            height={50}
            className="h-9 w-auto"
          />
          <span className="font-display text-2xl font-semibold tracking-tight">
            <span className="text-[#C5A46D]">Blood</span>Bridge
          </span>
        </Link>
        <ThemeToggle className="!border-white/15 !bg-white/5 !text-[#FAF8F3]" />
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto px-4 py-6">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            active={pathname === item.href}
            onClick={() => setMobileOpen(false)}
          />
        ))}
      </nav>

      <div className="px-4 pb-4">
        <Link
          href="/"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/75 transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
        >
          <ArrowLeft size={14} />
          Public Site
        </Link>
      </div>

      {/* User footer */}
      <div className="border-t border-white/10 px-4 py-4">
        <div className="flex items-center gap-3 px-2 py-1.5">
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/15 bg-white/10">
            {userAvatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={userAvatar} alt={userName} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-[#C5A46D]">
                {userName?.[0]?.toUpperCase() || '?'}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-[#FAF8F3]">{userName || 'Guest'}</p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A46D]">
              {ROLE_BADGE[normalizedRole] || ROLE_BADGE.donor}
            </p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            aria-label="Log out"
            className="rounded-lg p-1.5 text-white/55 transition-colors hover:bg-white/10 hover:text-[#FAF8F3]"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#242424] px-4 py-3 text-[#FAF8F3] dark:bg-[#141417] lg:hidden">
        <Link href="/" className="inline-flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="BloodBridge Logo"
            width={180}
            height={50}
            className="h-8 w-auto"
          />
          <span className="font-display text-xl font-semibold tracking-tight">
            <span className="text-[#C5A46D]">Blood</span>Bridge
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle className="!border-white/15 !bg-white/5 !text-[#FAF8F3]" />
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="rounded-lg p-2 text-white/75 hover:bg-white/10 hover:text-white"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 lg:block">{SidebarContent}</aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-72 shadow-2xl">
            <div className="absolute right-3 top-3 z-10">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            {SidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
