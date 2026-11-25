"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MapPin, Mail, ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { useQuote } from "./QuoteProvider";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Explore Cars", href: "/explore-cars" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const { openQuote } = useQuote();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top Australian Utility Bar */}
      <div className="hidden bg-[#0B0E14] text-xs text-slate-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#EFBF04]" />
              Dandenong VIC 3175 &amp; Wyndham Vale VIC 3024
            </span>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#EFBF04]" />
              {SITE_INFO.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Melbourne, Australia</span>
            <a
              href={SITE_INFO.phones.primaryHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-[#EFBF04]"
            >
              <Phone className="h-3.5 w-3.5 text-[#EE1243]" />
              {SITE_INFO.phones.primary}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B0E14] text-[#EFBF04] shadow-sm transition group-hover:bg-[#EE1243] group-hover:text-white">
            <svg
              viewBox="0 0 32 32"
              className="h-6 w-6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M16 3L27 9.5V22.5L16 29L5 22.5V9.5L16 3Z"
                stroke="currentColor"
                strokeWidth="2.2"
              />
              <path
                d="M10 17.5L12.5 12H19.5L22 17.5M10 17.5V20.5H12.5M10 17.5H22M22 17.5V20.5H19.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="font-display text-2xl font-bold uppercase tracking-wider text-slate-900">
              BEE<span className="text-[#EE1243]">SUP</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Australia • Cars &amp; Rentals
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold uppercase tracking-wide transition ${
                  active
                    ? "text-[#EE1243]"
                    : "text-slate-700 hover:text-[#EE1243]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => openQuote()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#EE1243] px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#c80d37]"
          >
            Get a Quote
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold uppercase tracking-wide ${
                    active
                      ? "bg-[#EE1243]/10 text-[#EE1243]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openQuote();
              }}
              className="mt-2 w-full rounded-lg bg-[#EE1243] py-3 font-display text-sm font-semibold uppercase tracking-wider text-white"
            >
              Get a Quote
            </button>
            <a
              href={SITE_INFO.phones.primaryHref}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-sm font-semibold text-slate-800"
            >
              <Phone className="h-4 w-4 text-[#EE1243]" />
              {SITE_INFO.phones.primary}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
