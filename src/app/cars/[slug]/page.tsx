import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Fuel,
  Gauge,
  MapPin,
  Settings2,
  ShieldCheck,
  Calendar,
  Car as CarIcon,
} from "lucide-react";
import { CARS, type Car } from "@/data/cars";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { VehicleGallery } from "@/components/VehicleGallery";
import { VehicleApplyForm } from "@/components/VehicleApplyForm";
import { RentVsOwnCalculator } from "@/components/RentVsOwnCalculator";
import { CarCard } from "@/components/CarCard";

export const dynamic = "force-dynamic";

async function loadCarAndRelated(slug: string): Promise<{
  car: Car | null;
  related: Car[];
}> {
  if (isDatabaseConfigured()) {
    try {
      const dbCar = await prisma.car.findUnique({ where: { slug } });
      if (!dbCar) return { car: null, related: [] };
      const dbRelated = await prisma.car.findMany({
        where: { slug: { not: slug }, availability: { not: "Sold" } },
        take: 3,
        orderBy: { createdAt: "desc" },
      });
      return {
        car: dbCar as unknown as Car,
        related: dbRelated as unknown as Car[],
      };
    } catch {
      // Fallback if DB is unreachable
    }
  }
  const fallbackCar = CARS.find((c) => c.slug === slug) ?? null;
  const fallbackRelated = CARS.filter(
    (c) => c.slug !== slug && c.availability !== "Sold"
  ).slice(0, 3);
  return { car: fallbackCar, related: fallbackRelated };
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { car, related } = await loadCarAndRelated(slug);
  if (!car) notFound();

  const galleryImages =
    car.gallery && car.gallery.length > 0 ? car.gallery : [car.image];

  const hubAddress =
    car.location === "Wyndham Vale VIC"
      ? "62 Fitzrovia Drive, Wyndham Vale VIC 3024"
      : "2 Goldlang Street, Dandenong VIC 3175";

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
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                car.availability === "Available"
                  ? "bg-emerald-600 text-white"
                  : car.availability === "Reserved"
                    ? "bg-amber-500 text-slate-950"
                    : "bg-slate-700 text-white"
              }`}
            >
              {car.availability}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-200">
              {car.bodyType}
            </span>
            {car.rideshareApproved && (
              <span className="rounded-full bg-[#EFBF04] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0B0E14]">
                Uber / DiDi Eligible
              </span>
            )}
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
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Gallery, Overview, Specs, Location */}
            <div className="space-y-6 lg:col-span-7">
              <VehicleGallery title={car.title} images={galleryImages} />

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-display text-2xl font-bold uppercase text-slate-900">
                  Vehicle Overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {car.summary}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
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
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <Calendar className="h-4 w-4 text-[#C99A00]" />
                    <div className="mt-1 text-xs text-slate-500">Year</div>
                    <div className="font-semibold text-slate-900">{car.year}</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <CarIcon className="h-4 w-4 text-[#C99A00]" />
                    <div className="mt-1 text-xs text-slate-500">Body Type</div>
                    <div className="font-semibold text-slate-900">
                      {car.bodyType}
                    </div>
                  </div>
                </div>

                <h3 className="mt-8 font-display text-lg font-bold uppercase text-slate-900">
                  Features &amp; Mechanical Inspection
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                    Cert: {car.inspectionCert}
                  </span>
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

              {/* Melbourne Pickup Hub Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-bold uppercase text-slate-900">
                  Inspection &amp; Pickup Location
                </h3>
                <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C99A00]" />
                  {hubAddress}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Mon–Fri: 9:00 AM – 6:00 PM AEST • Sat: 9:00 AM – 4:00 PM AEST
                </p>
              </div>
            </div>

            {/* Right Column: Sticky Pricing & Direct Application Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-24">
                <Suspense
                  fallback={
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
                      Loading application form...
                    </div>
                  }
                >
                  <VehicleApplyForm car={car} />
                </Suspense>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <RentVsOwnCalculator initialCar={car} compact />
          </div>

          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-slate-900">
                More Available Vehicles in Melbourne
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {related.map((item) => (
                  <CarCard key={item.slug} car={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
