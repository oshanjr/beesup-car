"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ArrowRight,
  Phone,
} from "lucide-react";
import { BODY_TYPES, BRANDS, CARS } from "@/data/cars";
import { SITE_INFO } from "@/data/site";
import { CarCard } from "./CarCard";
import { useQuote } from "./QuoteProvider";

export function HeroWithSearch() {
  const router = useRouter();
  const { openQuote } = useQuote();
  const [slideIdx, setSlideIdx] = useState(0);

  const [condition, setCondition] = useState("");
  const [location, setLocation] = useState("");
  const [brand, setBrand] = useState("");
  const [bodyType, setBodyType] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SITE_INFO.heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = SITE_INFO.heroSlides[slideIdx];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (condition) params.set("condition", condition);
    if (location) params.set("location", location);
    if (brand) params.set("brand", brand);
    if (bodyType) params.set("bodyType", bodyType);
    if (maxPrice) params.set("maxPrice", maxPrice);
    const qs = params.toString();
    router.push(qs ? `/explore-cars?${qs}` : "/explore-cars");
  };

  return (
    <section className="relative overflow-hidden bg-[#0B0E14] text-white">
      {/* Background atmospheric automotive visual */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1800&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B0E14] via-[#0B0E14]/90 to-[#0B0E14]/55" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 md:pb-24 md:pt-20 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EFBF04]/40 bg-[#EFBF04]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#EFBF04]">
            <ShieldCheck className="h-4 w-4" />
            {currentSlide.eyebrow}
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {currentSlide.headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {currentSlide.subtext}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/explore-cars"
              className="inline-flex items-center gap-2 rounded-xl bg-[#EE1243] px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white shadow-lg shadow-[#EE1243]/25 transition hover:bg-[#c80d37]"
            >
              Explore Melbourne Fleet
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => openQuote(undefined, "Rent-to-Own")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white backdrop-blur transition hover:bg-white/20"
            >
              Apply for Rent-to-Own
            </button>
          </div>

          {/* Slide indicators */}
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setSlideIdx(
                  (prev) =>
                    (prev - 1 + SITE_INFO.heroSlides.length) %
                    SITE_INFO.heroSlides.length
                )
              }
              aria-label="Previous slide"
              className="rounded-full border border-white/20 p-1.5 text-slate-300 transition hover:border-white hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {SITE_INFO.heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === slideIdx ? "w-8 bg-[#EE1243]" : "w-2 bg-white/35"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setSlideIdx((prev) => (prev + 1) % SITE_INFO.heroSlides.length)
              }
              aria-label="Next slide"
              className="rounded-full border border-white/20 p-1.5 text-slate-300 transition hover:border-white hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Search / Filter Bar */}
        <form
          onSubmit={handleSearch}
          className="mt-12 rounded-2xl border border-white/15 bg-white p-4 text-slate-900 shadow-2xl sm:p-6"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
              I&apos;m Looking For
            </span>
            <span className="text-xs font-medium text-slate-500">
              Dandenong &amp; Wyndham Vale, VIC
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              aria-label="Condition"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-800 outline-none focus:border-[#EE1243]"
            >
              <option value="">All Conditions</option>
              <option value="New Arrival">New Arrivals</option>
              <option value="Used">Used Cars</option>
            </select>

            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              aria-label="Location"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-800 outline-none focus:border-[#EE1243]"
            >
              <option value="">All Melbourne Hubs</option>
              <option value="Dandenong VIC">Dandenong VIC</option>
              <option value="Wyndham Vale VIC">Wyndham Vale VIC</option>
            </select>

            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              aria-label="Brand"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-800 outline-none focus:border-[#EE1243]"
            >
              <option value="">All Brands</option>
              {BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              value={bodyType}
              onChange={(e) => setBodyType(e.target.value)}
              aria-label="Body Type"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-800 outline-none focus:border-[#EE1243]"
            >
              <option value="">All Body Types</option>
              {BODY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              aria-label="Max Price"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-800 outline-none focus:border-[#EE1243]"
            >
              <option value="">Any Price (AUD)</option>
              <option value="12000">Under A$12,000</option>
              <option value="25000">Under A$25,000</option>
              <option value="35000">Under A$35,000</option>
            </select>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#EE1243] px-5 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#c80d37]"
            >
              <Search className="h-4 w-4" />
              Find Now
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export function FeaturedVehiclesSection() {
  const [tab, setTab] = useState<"All" | "New Arrival" | "Used">("All");

  const filtered = CARS.filter((car) => {
    if (tab === "All") return car.featured;
    return car.condition === tab;
  }).slice(0, 6);

  return (
    <section className="bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EE1243]">
              New &amp; Top Picks
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-slate-900 sm:text-4xl">
              Featured <span className="text-[#EE1243]">Vehicles</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["All", "New Arrival", "Used"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  tab === item
                    ? "bg-[#EE1243] text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#EE1243]"
                }`}
              >
                {item === "All" ? "All Cars" : item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((car) => (
            <CarCard key={car.slug} car={car} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/explore-cars"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0B0E14] px-7 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#0B0E14] hover:text-white"
          >
            View All Melbourne Cars
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function DealsBanner() {
  const { openQuote } = useQuote();
  return (
    <section className="relative overflow-hidden bg-[#0B0E14] py-14 text-white">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#EE1243]/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#EFBF04]/15 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#EFBF04]">
            Your Dream Car Awaits — Don&apos;t Miss Out!
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide sm:text-4xl">
            Drive Home Today with Beesup&apos;s Exclusive Deals
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Why wait? With unbeatable AUD prices, flexible weekly rent-to-own
            payment options, and a wide selection of quality roadworthy cars in
            Melbourne, now is the perfect time to own your next vehicle.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => openQuote()}
            className="rounded-xl bg-[#EE1243] px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#c80d37]"
          >
            Get a Free Quote
          </button>
          <a
            href={SITE_INFO.phones.primaryHref}
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-white/10"
          >
            <Phone className="h-4 w-4 text-[#EFBF04]" />
            {SITE_INFO.phones.primary}
          </a>
        </div>
      </div>
    </section>
  );
}
