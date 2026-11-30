import React from "react";
import Link from "next/link";
import { Star, ShieldCheck, CheckCircle2, MapPin, ArrowRight } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import {
  HeroWithSearch,
  FeaturedVehiclesSection,
  DealsBanner,
} from "@/components/HomeSections";
import { RentVsOwnCalculator } from "@/components/RentVsOwnCalculator";

export default function HomePage() {
  return (
    <>
      <HeroWithSearch />

      {/* 3 Easy Steps */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A00]">
              Simple. Fast. Flexible.
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-slate-900 sm:text-4xl">
              Get Your Car in{" "}
              <span className="text-[#C99A00]">3 Easy Steps</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SITE_INFO.steps.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-7 transition hover:border-[#EFBF04]/40 hover:bg-white hover:shadow-lg"
              >
                <span className="font-display text-5xl font-bold text-[#C99A00]/15">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DealsBanner />

      <FeaturedVehiclesSection />

      {/* Interactive Rent-to-Own Financial Estimator */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RentVsOwnCalculator />
        </div>
      </section>

      {/* Why Choose Beesup */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A00]">
                Driven by Trust. Powered by Value.
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-slate-900 sm:text-4xl">
                Why Choose Our Car Dealer{" "}
                <span className="text-[#C99A00]">Services</span>?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                At Beesup, we’re more than just a car sales and rental company —
                we’re your trusted partner on Australian roads. Every vehicle is
                carefully inspected, every deal is transparent, and every
                customer matters.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {[
                  "Victorian Roadworthy Certificate (RWC) & mechanical inspection",
                  "Flexible Rent-to-Own plans with clear weekly AUD payments",
                  "Two convenient Melbourne hubs: Dandenong & Wyndham Vale",
                  "Friendly local support for students, families & rideshare drivers",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A00]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B0E14] px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#EFBF04] hover:text-[#0B0E14]"
                >
                  About Beesup Australia
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {SITE_INFO.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`rounded-2xl p-6 ${
                    idx === 0
                      ? "bg-[#EFBF04] text-[#0B0E14]"
                      : idx === 3
                        ? "bg-[#0B0E14] text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  <div className="font-display text-4xl font-bold sm:text-5xl">
                    {stat.value}
                  </div>
                  <div
                    className={`mt-2 text-xs font-bold uppercase tracking-wider ${
                      idx === 0
                        ? "text-[#0B0E14]/80"
                        : idx === 3
                          ? "text-white/85"
                          : "text-slate-500"
                    }`}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C99A00]">
              Real Stories. Real Satisfaction.
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-slate-900 sm:text-4xl">
              Trusted by <span className="text-[#C99A00]">Satisfied</span>{" "}
              Melbourne Drivers
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SITE_INFO.testimonials.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-[#EFBF04]">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {t.plan}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="font-display text-base font-bold uppercase text-slate-900">
                    {t.name}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3 w-3 text-[#C99A00]" />
                    {t.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#0B0E14] to-[#162033] p-8 text-white shadow-xl md:flex-row md:items-center md:p-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#EFBF04]">
                <ShieldCheck className="h-4 w-4" />
                Melbourne &amp; Regional Victoria
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide sm:text-4xl">
                Have Questions or Ready to Drive?
              </h2>
              <p className="mt-2 text-sm text-white/90 sm:text-base">
                Whether you want to learn more about our rent-to-own plans,
                browse our car selection, or schedule a test drive in Dandenong
                or Wyndham Vale, our team is ready to help.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-xl bg-white px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider bg-[#EFBF04] text-[#0B0E14] shadow transition hover:bg-white"
            >
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
