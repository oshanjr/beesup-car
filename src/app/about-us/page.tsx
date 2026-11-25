import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, MapPin, ShieldCheck, UserCheck } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { AboutQuoteButton } from "@/components/AboutQuoteButton";

export const metadata = {
  title: "About Us",
};

export default function AboutUsPage() {
  return (
    <>
      <section className="bg-[#0B0E14] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-[#EFBF04]">About Us</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-wide sm:text-5xl">
            About <span className="text-[#C99A00]">Beesup Australia</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Your trusted car sales, rental, and Rent-to-Own partner in
            Melbourne, Victoria.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A00]">
                Your Trusted Car Sales &amp; Rental Partner
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-slate-900 sm:text-4xl">
                Welcome to {SITE_INFO.legalName}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Welcome to <strong>{SITE_INFO.legalName}</strong> — your
                reliable source for flexible and affordable car sales and rental
                services in Melbourne. Whether you&apos;re looking to purchase a
                vehicle or need a dependable rental, we offer options designed
                to fit your lifestyle and budget.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                We proudly offer our <strong>Rent-to-Own</strong> program — the
                perfect solution for Australian drivers who want to get behind
                the wheel now and pay over time, with the option to own the
                vehicle outright at the end of the rental period.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFBF04]/10 text-[#C99A00]">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-lg font-bold uppercase text-slate-900">
                      {SITE_INFO.director}
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {SITE_INFO.directorRole} • {SITE_INFO.legalName}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  Upholding the highest standards of professionalism, roadworthy
                  quality, and transparent customer service across Victoria.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <AboutQuoteButton />
                <Link
                  href="/explore-cars"
                  className="rounded-xl border border-slate-300 px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-slate-800 transition hover:bg-slate-50"
                >
                  Browse Vehicles
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80"
                  alt="Beesup Melbourne showroom vehicles"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SITE_INFO.locations.map((loc) => (
                  <div
                    key={loc.name}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#C99A00]">
                      <MapPin className="h-3.5 w-3.5" />
                      {loc.badge}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold uppercase text-slate-900">
                      {loc.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{loc.address}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Easy Steps */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C99A00]">
              <ShieldCheck className="h-4 w-4" />
              Simple. Fast. Flexible.
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-slate-900">
              Get Your Car in 3 Easy Steps
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SITE_INFO.steps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-bold text-[#C99A00]/25">
                    {s.step}
                  </span>
                  <CheckCircle2 className="h-5 w-5 text-[#C99A00]" />
                </div>
                <h3 className="mt-3 font-display text-xl font-bold uppercase text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
