"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Gauge, Settings2, MapPin, ArrowRight, Sparkles } from "lucide-react";
import type { Car } from "@/data/cars";
import { useQuote } from "./QuoteProvider";

export function CarCard({ car }: { car: Car }) {
  const { openQuote } = useQuote();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Image
          src={car.image}
          alt={car.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm ${
              car.availability === "Available"
                ? "bg-emerald-600 text-white"
                : car.availability === "Reserved"
                  ? "bg-amber-500 text-slate-950"
                  : "bg-slate-800 text-white"
            }`}
          >
            {car.availability}
          </span>
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-800 shadow-sm">
            {car.bodyType}
          </span>
          {car.rideshareApproved && (
            <span className="rounded-full bg-[#0B0E14]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#EFBF04] shadow-sm">
              Uber / DiDi
            </span>
          )}
        </div>
        <div className="absolute bottom-3 right-3 rounded-lg bg-[#EFBF04] px-2.5 py-1 text-xs font-bold text-slate-950 shadow">
          From A${car.weeklyRentToOwnAud}/wk
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#C99A00]" />
            {car.location}
          </span>
          <span>{car.fuelType}</span>
        </div>

        <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-slate-900 group-hover:text-[#C99A00] transition">
          <Link href={`/cars/${car.slug}`}>{car.title}</Link>
        </h3>

        <div className="mt-3 grid grid-cols-3 gap-2 border-y border-slate-100 py-3 text-xs text-slate-600">
          <div className="flex items-center gap-1.5">
            <Settings2 className="h-3.5 w-3.5 text-slate-400" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-slate-400" />
            <span>{car.drivetrain}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="h-3.5 w-3.5 text-slate-400" />
            <span>{car.odometerKm.toLocaleString("en-AU")} km</span>
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Drive-Away Price
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-bold text-slate-900">
                A${car.priceAud.toLocaleString("en-AU")}
              </span>
              {car.originalPriceAud && (
                <span className="text-xs text-slate-400 line-through">
                  A${car.originalPriceAud.toLocaleString("en-AU")}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => openQuote(car.title, "Rent-to-Own")}
            className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold uppercase tracking-wide text-slate-800 transition hover:bg-[#EFBF04] hover:text-[#0B0E14]"
          >
            Rent-to-Own
          </button>
        </div>

        <Link
          href={`/cars/${car.slug}`}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B0E14] py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#EFBF04] hover:text-[#0B0E14]"
        >
          More Detail
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
