"use client";

import { authClient } from "@/lib/auth-client";
import { Avatar, Dropdown, Label } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { BiLogOut } from "react-icons/bi";
import { CgProfile } from "react-icons/cg";
import { MdDashboard } from "react-icons/md";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/donation-requests", label: "Requests" },
  { href: "/search-donor", label: "Donors" },
  { href: "/founding", label: "Foundation" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const pathname = usePathname();
  if (pathname.includes("dashboard")) {
    return null;
  }

  const handleSignOut = async () => {
    await authClient.signOut();
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-[#141619]/[0.08] bg-[#FAF7F2]/88 text-[#141619] backdrop-blur-md">
      <header className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#141619]/12 bg-white text-[#141619] transition hover:border-[#6E1423]/40 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <Link href="/" className="group flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="BloodBridge Logo"
              width={180}
              height={50}
              className="h-9 w-auto transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-display text-2xl font-semibold tracking-tight text-[#141619]">
              <span className="text-[#6E1423]">Blood</span>Bridge
            </span>
          </Link>
        </div>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-[#141619]"
                      : "text-[#5B5750] hover:text-[#141619]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#6E1423]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {!user ? (
          <div className="hidden items-center gap-4 md:flex">
            <Link
              href="/login"
              className="px-3 py-2 text-sm font-medium text-[#5B5750] transition-colors hover:text-[#141619]"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#6E1423] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] shadow-[0_2px_10px_rgba(110,20,35,0.18)] transition-all duration-300 hover:bg-[#4F0D18]"
            >
              Join Network
              <ArrowUpRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="hidden items-center gap-4 md:flex">
            <Link
              href="/dashboard"
              className="rounded-full border border-[#141619]/12 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#141619] transition-all hover:border-[#6E1423]/40 hover:text-[#6E1423]"
            >
              Dashboard
            </Link>

            <Dropdown>
              <Dropdown.Trigger className="rounded-full ring-1 ring-[#141619]/15 transition-all hover:ring-[#6E1423]">
                <Avatar size="sm" aria-label="User menu">
                  <Avatar.Image
                    referrerPolicy="no-referrer"
                    alt={user?.name || "User"}
                    src={user?.image}
                  />
                  <Avatar.Fallback>{user?.name?.charAt(0) || "U"}</Avatar.Fallback>
                </Avatar>
              </Dropdown.Trigger>
              <Dropdown.Popover className="border border-[#141619]/10 bg-white shadow-xl">
                <div className="border-b border-[#141619]/[0.08] px-3.5 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar size="sm">
                      <Avatar.Image alt={user?.name} src={user?.image} />
                      <Avatar.Fallback delayMs={600}>
                        {user?.name?.charAt(0) || "U"}
                      </Avatar.Fallback>
                    </Avatar>
                    <div className="flex flex-col gap-0.5">
                      <p className="text-sm font-semibold leading-5 text-[#141619]">
                        {user?.name}
                      </p>
                      <p className="text-xs leading-none text-[#5B5750]">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                </div>
                <Dropdown.Menu aria-label="User navigation">
                  <Dropdown.Item id="dashboard" textValue="Dashboard">
                    <Link className="flex w-full items-center gap-2.5 text-[#141619]" href="/dashboard">
                      <MdDashboard className="text-[#6E1423]" />
                      <Label>Dashboard</Label>
                    </Link>
                  </Dropdown.Item>

                  <Dropdown.Item id="profile" textValue="Profile">
                    <Link className="flex w-full items-center gap-2.5 text-[#141619]" href="/dashboard/profile">
                      <CgProfile className="text-[#B8965A]" />
                      <Label>Profile</Label>
                    </Link>
                  </Dropdown.Item>

                  <Dropdown.Item
                    id="logout"
                    textValue="Logout"
                    variant="danger"
                    onClick={handleSignOut}
                  >
                    <BiLogOut />
                    <Label>Logout</Label>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          </div>
        )}
      </header>

      {isMenuOpen && (
        <div className="border-t border-[#141619]/[0.08] bg-[#FAF7F2] md:hidden">
          <ul className="flex flex-col gap-1 p-4">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-[#6E1423]/10 text-[#6E1423]"
                        : "text-[#5B5750] hover:bg-white hover:text-[#141619]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}

            {!user ? (
              <li className="mt-3 flex flex-col gap-2 border-t border-[#141619]/[0.08] pt-4">
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-full border border-[#141619]/12 bg-white py-2.5 text-center text-sm font-medium text-[#141619]"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-full bg-[#6E1423] py-2.5 text-center text-sm font-medium text-[#FAF7F2]"
                >
                  Join Network
                </Link>
              </li>
            ) : (
              <li className="mt-3 flex flex-col gap-2 border-t border-[#141619]/[0.08] pt-4">
                <Link
                  href="/dashboard"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl border border-[#141619]/10 bg-white px-4 py-2.5 text-sm font-medium text-[#141619]"
                >
                  Dashboard
                </Link>
                <Link
                  href="/dashboard/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl border border-[#141619]/10 bg-white px-4 py-2.5 text-sm font-medium text-[#5B5750]"
                >
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="rounded-xl border border-[#6E1423]/20 bg-[#F8EFF1] px-4 py-2.5 text-left text-sm font-medium text-[#6E1423]"
                >
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
