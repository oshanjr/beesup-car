"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#0B0E14] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm"
            >
              <div className="relative h-11 w-32 overflow-hidden">
                <Image
                  src="/logo.jpg"
                  alt="Beesup Australia"
                  fill
                  sizes="128px"
                  className="scale-125 object-cover object-center"
                />
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {SITE_INFO.legalName} — Trusted car sales, rentals, and flexible
              rent-to-own plans in Melbourne, Victoria. Quality inspected
              vehicles to get you driving today.
            </p>
            <div className="mt-5 flex items-center gap-3 text-xs text-slate-400">
              <span className="rounded-full border border-slate-700 px-3 py-1">
                Melbourne, VIC
              </span>
              <span className="rounded-full border border-slate-700 px-3 py-1">
                RWC Inspected
              </span>
            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="font-display text-base font-semibold uppercase tracking-wider text-white">
              Useful Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about-us" className="transition hover:text-[#EFBF04]">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/explore-cars"
                  className="transition hover:text-[#EFBF04]"
                >
                  Explore Cars
                </Link>
              </li>
              <li>
                <Link
                  href="/explore-cars?bodyType=SUV"
                  className="transition hover:text-[#EFBF04]"
                >
                  SUVs &amp; 4WDs
                </Link>
              </li>
              <li>
                <Link
                  href="/explore-cars?category=Student+Cars"
                  className="transition hover:text-[#EFBF04]"
                >
                  Student Cars
                </Link>
              </li>
              <li>
                <Link
                  href="/explore-cars?category=Luxury+Cars"
                  className="transition hover:text-[#EFBF04]"
                >
                  Luxury Cars
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#EFBF04]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hubs */}
          <div>
            <h4 className="font-display text-base font-semibold uppercase tracking-wider text-white">
              Melbourne Hubs
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A00]" />
                <span>
                  <strong className="block text-white">Dandenong</strong>
                  2 Goldlang Street, Dandenong VIC 3175
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EFBF04]" />
                <span>
                  <strong className="block text-white">Wyndham Vale</strong>
                  62 Fitzrovia Drive, Wyndham Vale VIC 3024
                </span>
              </li>
              <li>
                <a
                  href={SITE_INFO.phones.primaryHref}
                  className="flex items-center gap-2.5 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C99A00]" />
                  {SITE_INFO.phones.primary}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-2.5 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#EFBF04]" />
                  {SITE_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Subscribe */}
          <div>
            <h4 className="font-display text-base font-semibold uppercase tracking-wider text-white">
              Subscribe Us
            </h4>
            <p className="mt-4 text-sm text-slate-400">
              Stay updated with new Melbourne arrivals and exclusive rent-to-own
              deals.
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-500/15 p-3 text-xs font-medium text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Thanks for subscribing to Beesup Australia updates!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full rounded-lg border border-slate-700 bg-[#131822] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-[#EFBF04]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#EFBF04] px-3.5 text-[#0B0E14] transition hover:bg-[#d9ab00]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.legalName}. All Rights
            Reserved. • Developed by{" "}
            <a
              href="https://oshanjr.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#EFBF04] transition hover:text-white"
            >
              oshanjr
            </a>
          </p>
          <div className="flex items-center gap-4">
            <span>Car Sales, Rentals &amp; Rent-to-Own • Victoria, Australia</span>
            <Link
              href="/admin"
              className="rounded border border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-300 transition hover:border-[#EFBF04] hover:text-[#EFBF04]"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
