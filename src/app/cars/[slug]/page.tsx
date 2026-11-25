import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Fuel,
  Gauge,
  MapPin,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import { CARS } from "@/data/cars";
import { CarDetailActions } from "@/components/CarDetailActions";
import { RentVsOwnCalculator } from "@/components/RentVsOwnCalculator";

export function generateStaticParams() {
  return CARS.map((car) => ({ slug: car.slug }));
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = CARS.find((c) => c.slug === slug);
  if (!car) notFound();

  return (
    <>
      <section className="bg-[#0B0E14] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/explore-cars"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 transition hover:text-[#EFBF04]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Explore Cars
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#EFBF04] px-3 py-1 text-xs font-bold uppercase tracking-wider">
              {car.condition}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-200">
              {car.bodyType}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[#EFBF04]">
              <MapPin className="h-3.5 w-3.5" />
              {car.location}
            </span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide sm:text-5xl">
            {car.title}
          </h1>
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left column */}
            <div className="space-y-6 lg:col-span-2">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <Image
                  src={car.image}
                  alt={car.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-display text-2xl font-bold uppercase text-slate-900">
                  Vehicle Overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {car.summary}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <Settings2 className="h-4 w-4 text-[#C99A00]" />
                    <div className="mt-1 text-xs text-slate-500">
                      Transmission
                    </div>
                    <div className="font-semibold text-slate-900">
                      {car.transmission}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <ShieldCheck className="h-4 w-4 text-[#C99A00]" />
                    <div className="mt-1 text-xs text-slate-500">
                      Drivetrain
                    </div>
                    <div className="font-semibold text-slate-900">
                      {car.drivetrain}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <Fuel className="h-4 w-4 text-[#C99A00]" />
                    <div className="mt-1 text-xs text-slate-500">Fuel Type</div>
                    <div className="font-semibold text-slate-900">
                      {car.fuelType}
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <Gauge className="h-4 w-4 text-[#C99A00]" />
                    <div className="mt-1 text-xs text-slate-500">Odometer</div>
                    <div className="font-semibold text-slate-900">
                      {car.odometerKm.toLocaleString("en-AU")} km
                    </div>
                  </div>
                </div>

                <h3 className="mt-8 font-display text-lg font-bold uppercase text-slate-900">
                  Features &amp; Mechanical Inspection
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200">
                    Cert: {car.inspectionCert}
                  </span>
                  {car.rideshareApproved && (
                    <span className="rounded-full bg-[#EFBF04]/20 px-3 py-1 text-xs font-bold text-amber-900">
                      Uber / DiDi Eligible
                    </span>
                  )}
                  {car.features.map((feat) => (
                    <span
                      key={feat}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                <h3 className="mt-8 font-display text-lg font-bold uppercase text-slate-900">
                  Key Australian Highlights
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {car.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A00]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right column pricing */}
            <div>
              <div className="sticky top-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Outright Drive-Away Price
                </span>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-bold text-slate-900">
                    A${car.priceAud.toLocaleString("en-AU")}
                  </span>
                  {car.originalPriceAud && (
                    <span className="text-sm text-slate-400 line-through">
                      A${car.originalPriceAud.toLocaleString("en-AU")}
                    </span>
                  )}
                </div>

                <div className="mt-5 space-y-3 rounded-xl bg-slate-50 p-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Rent-to-Own Plan</span>
                    <span className="font-bold text-[#C99A00]">
                      A${car.weeklyRentToOwnAud}/week
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Standard Rental</span>
                    <span className="font-bold text-slate-900">
                      A${car.weeklyRentalAud}/week
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                    <span className="text-slate-600">Typical Deposit</span>
                    <span className="font-semibold text-slate-900">
                      A${car.depositAud.toLocaleString("en-AU")}
                    </span>
                  </div>
                </div>

                <CarDetailActions carTitle={car.title} />
              </div>
            </div>
          </div>

          <div className="mt-10">
            <RentVsOwnCalculator initialCar={car} compact />
          </div>
        </div>
      </section>
    </>
  );
}
