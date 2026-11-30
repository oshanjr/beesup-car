"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, Check, X, ArrowRight, ShieldCheck } from "lucide-react";
import type { Car } from "@/data/cars";
import { useStore } from "./StoreProvider";

const TERMS = [12, 24, 36, 48] as const;

export function RentVsOwnCalculator({
  initialCar,
  compact = false,
}: {
  initialCar?: Car;
  compact?: boolean;
}) {
  const { cars } = useStore();
  const availableCars = useMemo(
    () => cars.filter((c) => c.availability !== "Sold"),
    [cars]
  );
  const [selectedSlug, setSelectedSlug] = useState(
    initialCar?.slug ?? ""
  );
  const [months, setMonths] = useState<(typeof TERMS)[number]>(36);
  const [deposit, setDeposit] = useState(initialCar?.depositAud ?? 1500);

  const car = useMemo(
    () =>
      availableCars.find((c) => c.slug === selectedSlug) ??
      availableCars[0] ??
      initialCar,
    [availableCars, selectedSlug, initialCar]
  );

  if (!car) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <Calculator className="mx-auto h-8 w-8 text-[#C99A00]" />
        <h2 className="mt-3 font-display text-2xl font-bold uppercase text-slate-900">
          Rent-to-Own Financial Estimator
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          No vehicles are currently available in inventory. Add a vehicle in the
          Admin Panel to calculate repayments.
        </p>
      </div>
    );
  }

  const weeks = Math.round((months / 12) * 52);
  // Estimated Rent-to-Own weekly payment factoring vehicle price, deposit, and term
  const principal = Math.max(car.priceAud - deposit, 2000);
  const serviceAndRegoWeekly = 34; // Indicative weekly allowance for VicRoads rego, roadside & servicing
  const weeklyRentToOwn = Math.round(
    (principal * 1.18) / weeks + serviceAndRegoWeekly
  );
  const weeklyRental = car.weeklyRentalAud;
  const residualPayout = months <= 24 ? Math.round(car.priceAud * 0.12) : 0;

  const applyHref = `/cars/${encodeURIComponent(
    car.slug
  )}?plan=Rent-to-Own&term=${months}&deposit=${deposit}#apply`;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C99A00]">
            <Calculator className="h-4 w-4" />
            Rent-to-Own Financial Estimator
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-wide text-slate-900 sm:text-3xl">
            Compare Pure Rental, Rent-to-Own &amp; Direct Purchase
          </h2>
        </div>
        <div className="rounded-xl bg-[#EFBF04]/15 px-4 py-2 text-xs font-semibold text-amber-900">
          Indicative AUD Estimate • Subject to Eligibility
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {!compact && (
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600">
              Select Vehicle
            </label>
            <select
              value={car.slug}
              onChange={(e) => {
                const next = availableCars.find((c) => c.slug === e.target.value);
                setSelectedSlug(e.target.value);
                if (next) setDeposit(next.depositAud);
              }}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm font-semibold text-slate-900 outline-none focus:border-[#EFBF04]"
            >
              {availableCars.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title} — A${c.priceAud.toLocaleString("en-AU")}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600">
            Lease / Own Term
          </label>
          <div className="grid grid-cols-4 gap-2">
            {TERMS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setMonths(t)}
                className={`rounded-xl py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                  months === t
                    ? "bg-[#EFBF04] text-[#0B0E14] shadow-sm"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#EFBF04]"
                }`}
              >
                {t} mo
              </button>
            ))}
          </div>
        </div>

        <div className={compact ? "lg:col-span-2" : ""}>
          <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-600">
            <span>Initial Deposit</span>
            <span className="text-sm text-[#C99A00]">
              A${deposit.toLocaleString("en-AU")}
            </span>
          </div>
          <input
            type="range"
            min={500}
            max={5000}
            step={100}
            value={deposit}
            onChange={(e) => setDeposit(Number(e.target.value))}
            aria-label="Initial deposit in AUD"
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#C99A00]"
          />
          <div className="mt-1 flex justify-between text-[11px] text-slate-400">
            <span>A$500</span>
            <span>A$2,500</span>
            <span>A$5,000</span>
          </div>
        </div>
      </div>

      {/* Side-by-side 3-column comparison */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Pure Rental */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Flexible Short/Long Term
            </span>
            <h3 className="mt-1 font-display text-xl font-bold uppercase text-slate-900">
              Pure Rental
            </h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-4xl font-bold text-slate-900">
                A${weeklyRental}
              </span>
              <span className="text-sm text-slate-500">/ week</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Refundable bond • Return anytime after min term
            </p>
            <ul className="mt-5 space-y-2.5 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                VicRoads Registration included
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Scheduled servicing &amp; 24/7 roadside
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Comprehensive insurance option
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <X className="h-4 w-4" />
                Ownership at end of term
              </li>
            </ul>
          </div>
          <Link
            href={`/cars/${encodeURIComponent(car.slug)}?plan=Rental#apply`}
            className="mt-6 block w-full rounded-xl border border-slate-300 bg-white py-3 text-center text-xs font-bold uppercase tracking-wider text-slate-800 transition hover:border-[#0B0E14] hover:bg-[#0B0E14] hover:text-white"
          >
            Book Rental
          </Link>
        </div>

        {/* Rent-to-Own (Highlighted) */}
        <div className="relative flex flex-col justify-between rounded-2xl border-2 border-[#EFBF04] bg-white p-6 shadow-xl">
          <span className="absolute -top-3 right-5 rounded-full bg-[#EFBF04] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B0E14]">
            Most Popular
          </span>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#C99A00]">
              Drive Today, Own Tomorrow
            </span>
            <h3 className="mt-1 font-display text-xl font-bold uppercase text-slate-900">
              Rent-to-Own ({months} Months)
            </h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-4xl font-bold text-[#C99A00]">
                A${weeklyRentToOwn}
              </span>
              <span className="text-sm text-slate-500">/ week</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              A${deposit.toLocaleString("en-AU")} upfront •{" "}
              {residualPayout > 0
                ? `A$${residualPayout.toLocaleString("en-AU")} final buyout`
                : "A$0 final balloon payout"}
            </p>
            <ul className="mt-5 space-y-2.5 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Full ownership transferred at term end
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                VicRoads Rego &amp; 24/7 Roadside Assist
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                No traditional bank loan required
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Early payout option available
              </li>
            </ul>
          </div>
          <Link
            href={applyHref}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EFBF04] py-3 text-xs font-bold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#d9ab00]"
          >
            Apply Online Now
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Direct Purchase */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Outright Ownership
            </span>
            <h3 className="mt-1 font-display text-xl font-bold uppercase text-slate-900">
              Direct Purchase
            </h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-4xl font-bold text-slate-900">
                A${car.priceAud.toLocaleString("en-AU")}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              One-time payment • Immediate VicRoads transfer
            </p>
            <ul className="mt-5 space-y-2.5 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Current Victorian Roadworthy (RWC)
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                100-Point mechanical inspection
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Lowest total lifetime cost
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                PPSR Clear Title guarantee
              </li>
            </ul>
          </div>
          <Link
            href={`/cars/${encodeURIComponent(car.slug)}?plan=Buy+Outright#apply`}
            className="mt-6 block w-full rounded-xl bg-[#0B0E14] py-3 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:bg-slate-800"
          >
            Reserve &amp; Buy
          </Link>
        </div>
      </div>
    </div>
  );
}
