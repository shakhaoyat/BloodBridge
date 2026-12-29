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
import { ThemeToggle } from "./ThemeProvider";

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
    <nav className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 text-[var(--text-primary)] backdrop-blur-md transition-colors duration-300">
      <header className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[#C5A46D] md:hidden"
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
            <span className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              <span className="text-[#650D1B] dark:text-[#C5A46D]">Blood</span>Bridge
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
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#650D1B] dark:bg-[#C5A46D]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {!user ? (
            <div className="hidden items-center gap-3 md:flex">
              <Link
                href="/login"
                className="px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#650D1B] px-5 py-2.5 text-sm font-medium text-[#FAF8F3] shadow-[0_2px_12px_rgba(101,13,27,0.22)] transition-all duration-300 hover:bg-[#A6192E]"
              >
                Join Network
                <ArrowUpRight size={14} />
              </Link>
            </div>
          ) : (
            <div className="hidden items-center gap-3 md:flex">
              <Link
                href="/dashboard"
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] transition-all hover:border-[#C5A46D] hover:text-[#650D1B] dark:hover:text-[#C5A46D]"
              >
                Dashboard
              </Link>

              <Dropdown>
                <Dropdown.Trigger className="rounded-full ring-1 ring-[var(--border-strong)] transition-all hover:ring-[#C5A46D]">
                  <Avatar size="sm" aria-label="User menu">
                    <Avatar.Image
                      referrerPolicy="no-referrer"
                      alt={user?.name || "User"}
                      src={user?.image || user?.avatar}
                    />
                    <Avatar.Fallback>{user?.name?.charAt(0) || "U"}</Avatar.Fallback>
                  </Avatar>
                </Dropdown.Trigger>
                <Dropdown.Popover className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xl">
                  <div className="border-b border-[var(--border-subtle)] px-3.5 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar size="sm">
                        <Avatar.Image alt={user?.name} src={user?.image || user?.avatar} />
                        <Avatar.Fallback delayMs={600}>
                          {user?.name?.charAt(0) || "U"}
                        </Avatar.Fallback>
                      </Avatar>
                      <div className="flex flex-col gap-0.5">
                        <p className="text-sm font-semibold leading-5 text-[var(--text-primary)]">
                          {user?.name}
                        </p>
                        <p className="text-xs leading-none text-[var(--text-secondary)]">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Dropdown.Menu aria-label="User navigation">
                    <Dropdown.Item id="dashboard" textValue="Dashboard">
                      <Link className="flex w-full items-center gap-2.5 text-[var(--text-primary)]" href="/dashboard">
                        <MdDashboard className="text-[#A6192E]" />
                        <Label>Dashboard</Label>
                      </Link>
                    </Dropdown.Item>

                    <Dropdown.Item id="profile" textValue="Profile">
                      <Link className="flex w-full items-center gap-2.5 text-[var(--text-primary)]" href="/dashboard/profile">
                        <CgProfile className="text-[#C5A46D]" />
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
        </div>
      </header>

      {isMenuOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] md:hidden">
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
                        ? "bg-[var(--bg-accent-soft)] text-[#650D1B] dark:text-[#C5A46D]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}

            {!user ? (
              <li className="mt-3 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-4">
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 text-center text-sm font-medium text-[var(--text-primary)]"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-full bg-[#650D1B] py-2.5 text-center text-sm font-medium text-[#FAF8F3]"
                >
                  Join Network
                </Link>
              </li>
            ) : (
              <li className="mt-3 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-4">
                <Link
                  href="/dashboard"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  Dashboard
                </Link>
                <Link
                  href="/dashboard/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)]"
                >
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="rounded-xl border border-[#A6192E]/25 bg-[var(--bg-accent-soft)] px-4 py-2.5 text-left text-sm font-medium text-[#A6192E]"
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
