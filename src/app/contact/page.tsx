"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { useStore } from "@/components/StoreProvider";

export default function ContactPage() {
  const { addQuote } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [hub, setHub] = useState("Dandenong VIC 3175");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addQuote({
      type: "Contact",
      name,
      phone,
      email,
      hub,
      plan: "General Enquiry",
      carTitle: "Contact Page Enquiry",
      notes: message,
    });
    setSent(true);
  };

  return (
    <>
      <section className="bg-[#0B0E14] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-[#EFBF04]">Contact</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-wide sm:text-5xl">
            Get Connected with <span className="text-[#C99A00]">Beesup</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            We’re here to help — reach out by phone, email, or visit our
            Melbourne hubs in Dandenong and Wyndham Vale.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFBF04]/10 text-[#C99A00]">
                <Phone className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold uppercase text-slate-900">
                Call Our Melbourne Team
              </h2>
              <div className="mt-2 space-y-1 text-sm text-slate-600">
                <a
                  href={SITE_INFO.phones.primaryHref}
                  className="block font-semibold text-slate-900 hover:text-[#C99A00]"
                >
                  {SITE_INFO.phones.primary} (Dandenong)
                </a>
                <a
                  href={SITE_INFO.phones.secondaryHref}
                  className="block font-semibold text-slate-900 hover:text-[#C99A00]"
                >
                  {SITE_INFO.phones.secondary} (Wyndham Vale)
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFBF04]/20 text-amber-800">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold uppercase text-slate-900">
                Email Enquiries
              </h2>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="mt-2 block text-sm font-semibold text-slate-900 hover:text-[#C99A00]"
              >
                {SITE_INFO.email}
              </a>
              <p className="mt-1 text-xs text-slate-500">
                Fast response for Rent-to-Own &amp; test drive bookings.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B0E14] text-white">
                <Clock className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold uppercase text-slate-900">
                Opening Hours (AEST)
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Mon – Fri: 9:00 AM – 6:00 PM
                <br />
                Saturday: 9:00 AM – 4:00 PM
                <br />
                Sunday: By Appointment
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-5">
            <div className="space-y-5 lg:col-span-2">
              {SITE_INFO.locations.map((loc) => (
                <div
                  key={loc.name}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span className="inline-block rounded-full bg-[#EFBF04]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C99A00]">
                    {loc.badge}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold uppercase text-slate-900">
                    {loc.name}
                  </h3>
                  <p className="mt-2 flex items-start gap-2 text-sm text-slate-600">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A00]" />
                    {loc.address}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">{loc.hours}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
              {sent ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h2 className="mt-3 font-display text-2xl font-bold uppercase text-slate-900">
                    Message Sent
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Thank you, {name}. Our {hub} team will get back to you
                    shortly!
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold uppercase text-slate-900">
                    Send Us a Message
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Have questions about our cars or Rent-to-Own plans? Fill in
                    your details below.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name *"
                        className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Australian Mobile (04XX XXX XXX) *"
                        className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address *"
                        className="rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                      />
                      <select
                        value={hub}
                        onChange={(e) => setHub(e.target.value)}
                        className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                      >
                        <option value="Dandenong VIC 3175">
                          Dandenong VIC 3175
                        </option>
                        <option value="Wyndham Vale VIC 3024">
                          Wyndham Vale VIC 3024
                        </option>
                      </select>
                    </div>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our Melbourne team help you?"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#EFBF04] py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#d9ab00]"
                    >
                      Send Enquiry
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
