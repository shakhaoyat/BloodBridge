import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { BsInstagram, BsTwitter } from "react-icons/bs";
import { LiaLinkedin } from "react-icons/lia";

const Footer = () => {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[#242424] text-[#FAF8F3] dark:bg-[#121214]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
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

            <p className="mt-4 text-sm leading-relaxed text-white/65">
              Connecting voluntary blood donors with patients in critical need,
              making emergency coordination faster, safer, and dignified across
              Bangladesh.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {[
                { icon: FaFacebook, label: "Facebook", href: "#" },
                { icon: BsInstagram, label: "Instagram", href: "#" },
                { icon: BsTwitter, label: "Twitter", href: "#" },
                { icon: LiaLinkedin, label: "LinkedIn", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/65 transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-white/65">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/search-donor" className="transition-colors hover:text-white">
                  Donor Directory
                </Link>
              </li>
              <li>
                <Link href="/donation-requests" className="transition-colors hover:text-white">
                  Donation Requests
                </Link>
              </li>
              <li>
                <Link href="/register" className="transition-colors hover:text-white">
                  Become a Donor
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
              Governance
            </h3>
            <ul className="space-y-3 text-sm text-white/65">
              <li>
                <Link href="/founding" className="transition-colors hover:text-white">
                  BloodBridge Foundation
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A46D]">
              Contact
            </h3>
            <div className="space-y-4 text-sm text-white/65">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" />
                <span>Rajshahi, Bangladesh</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C5A46D]" />
                <span>+880 17760-40031</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#C5A46D]" />
                <span>support@bloodbridge.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} BloodBridge. All rights reserved.</p>
          <p>Designed with care for voluntary healthcare.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
