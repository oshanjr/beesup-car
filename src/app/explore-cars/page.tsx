"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, RotateCcw } from "lucide-react";
import { BODY_TYPES, BRANDS, CARS } from "@/data/cars";
import { CarCard } from "@/components/CarCard";

function ExploreCarsContent() {
  const searchParams = useSearchParams();

  const [query, setQuery] = useState("");
  const [condition, setCondition] = useState(
    searchParams.get("condition") ?? ""
  );
  const [location, setLocation] = useState(searchParams.get("location") ?? "");
  const [brand, setBrand] = useState(searchParams.get("brand") ?? "");
  const [bodyType, setBodyType] = useState(searchParams.get("bodyType") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");

  const filteredCars = useMemo(() => {
    return CARS.filter((car) => {
      if (
        query &&
        !`${car.title} ${car.brand} ${car.model} ${car.bodyType}`
          .toLowerCase()
          .includes(query.toLowerCase())
      ) {
        return false;
      }
      if (condition && car.condition !== condition) return false;
      if (location && car.location !== location) return false;
      if (brand && car.brand !== brand) return false;
      if (bodyType && car.bodyType !== bodyType) return false;
      if (category && car.category !== category) return false;
      if (maxPrice && car.priceAud > Number(maxPrice)) return false;
      return true;
    });
  }, [query, condition, location, brand, bodyType, category, maxPrice]);

  const resetFilters = () => {
    setQuery("");
    setCondition("");
    setLocation("");
    setBrand("");
    setBodyType("");
    setCategory("");
    setMaxPrice("");
  };

  return (
    <>
      <section className="bg-[#0B0E14] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-[#EFBF04]">Explore Cars</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-wide sm:text-5xl">
            Explore Melbourne <span className="text-[#EE1243]">Vehicles</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Available for outright purchase, flexible rental, or Rent-to-Own at
            our Dandenong and Wyndham Vale hubs.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Panel */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-wide text-slate-900">
                <SlidersHorizontal className="h-4 w-4 text-[#EE1243]" />
                Filter Inventory ({filteredCars.length} vehicles)
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-[#EE1243]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Filters
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
              <div className="relative lg:col-span-2">
                <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search make, model, year..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none focus:border-[#EE1243]"
                />
              </div>

              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[#EE1243]"
              >
                <option value="">All Hubs</option>
                <option value="Dandenong VIC">Dandenong VIC</option>
                <option value="Wyndham Vale VIC">Wyndham Vale VIC</option>
              </select>

              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[#EE1243]"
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
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[#EE1243]"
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
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-[#EE1243]"
              >
                <option value="">Any Price (AUD)</option>
                <option value="12000">Under A$12,000</option>
                <option value="25000">Under A$25,000</option>
                <option value="35000">Under A$35,000</option>
              </select>
            </div>
          </div>

          {filteredCars.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <h2 className="font-display text-2xl font-bold uppercase text-slate-900">
                No Matching Vehicles Found
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Try clearing one of your filters or contact our Melbourne team to
                source a vehicle for you.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-xl bg-[#EE1243] px-6 py-2.5 text-sm font-semibold text-white"
              >
                Show All Vehicles
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCars.map((car) => (
                <CarCard key={car.slug} car={car} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function ExploreCarsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-slate-500">
          Loading Melbourne vehicle inventory...
        </div>
      }
    >
      <ExploreCarsContent />
    </Suspense>
  );
}
