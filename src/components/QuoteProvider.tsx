"use client";

import React, { createContext, useContext, useState } from "react";
import { X, CheckCircle2, Phone, MapPin } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { useStore } from "./StoreProvider";

interface QuoteContextValue {
  openQuote: (carTitle?: string, plan?: "Rent-to-Own" | "Rental" | "Buy Outright") => void;
}

const QuoteContext = createContext<QuoteContextValue>({
  openQuote: () => {},
});

export function useQuote() {
  return useContext(QuoteContext);
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const { cars, addQuote } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<
    "Rent-to-Own" | "Rental" | "Buy Outright"
  >("Rent-to-Own");
  const [selectedHub, setSelectedHub] = useState("Dandenong VIC 3175");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const openQuote = (
    carTitle?: string,
    plan: "Rent-to-Own" | "Rental" | "Buy Outright" = "Rent-to-Own"
  ) => {
    setSelectedCar(carTitle ?? "");
    setSelectedPlan(plan);
    setSubmitted(false);
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addQuote({
      type: "Quote",
      name,
      phone,
      email,
      hub: selectedHub,
      plan: selectedPlan,
      carTitle: selectedCar || "General Enquiry",
      notes,
    });
    setSubmitted(true);
  };

  return (
    <QuoteContext.Provider value={{ openQuote }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl md:p-8">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close quote modal"
              className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3
                  id="quote-modal-title"
                  className="font-display text-2xl font-bold uppercase tracking-wide text-slate-900"
                >
                  Quote Request Received
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Thanks, <span className="font-semibold">{name}</span>! Our
                  Melbourne team at{" "}
                  <span className="font-semibold">{selectedHub}</span> will call
                  you on <span className="font-semibold">{phone}</span> shortly
                  regarding{" "}
                  <span className="font-semibold">
                    {selectedCar || "your vehicle enquiry"}
                  </span>{" "}
                  ({selectedPlan}).
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={SITE_INFO.phones.primaryHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#EFBF04] px-5 py-2.5 text-sm font-semibold text-[#0B0E14] transition hover:bg-[#d9ab00]"
                  >
                    <Phone className="h-4 w-4" />
                    Call {SITE_INFO.phones.primary}
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <span className="inline-block rounded-full bg-[#EFBF04]/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-800">
                  Melbourne, Australia
                </span>
                <h3
                  id="quote-modal-title"
                  className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-slate-900"
                >
                  Get a Quote or Book a Test Drive
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Fast approval for Rent-to-Own, Rentals &amp; Car Sales across
                  Dandenong and Wyndham Vale.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Liam Robinson"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#EFBF04] focus:ring-2 focus:ring-[#EFBF04]/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                        Australian Mobile *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="04XX XXX XXX"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#EFBF04] focus:ring-2 focus:ring-[#EFBF04]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com.au"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#EFBF04] focus:ring-2 focus:ring-[#EFBF04]/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                        Preferred Hub
                      </label>
                      <div className="relative">
                        <MapPin className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <select
                          value={selectedHub}
                          onChange={(e) => setSelectedHub(e.target.value)}
                          className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-[#EFBF04]"
                        >
                          <option value="Dandenong VIC 3175">
                            Dandenong VIC 3175
                          </option>
                          <option value="Wyndham Vale VIC 3024">
                            Wyndham Vale VIC 3024
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                        Plan Option
                      </label>
                      <select
                        value={selectedPlan}
                        onChange={(e) =>
                          setSelectedPlan(
                            e.target.value as
                              | "Rent-to-Own"
                              | "Rental"
                              | "Buy Outright"
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#EFBF04]"
                      >
                        <option value="Rent-to-Own">Rent-to-Own</option>
                        <option value="Rental">Short / Long-Term Rental</option>
                        <option value="Buy Outright">Buy Outright</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                        Vehicle of Interest
                      </label>
                      <select
                        value={selectedCar}
                        onChange={(e) => setSelectedCar(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#EFBF04]"
                      >
                        <option value="">Any / Help Me Choose</option>
                        {cars.map((car) => (
                          <option key={car.slug} value={car.title}>
                            {car.title} (A${car.priceAud.toLocaleString("en-AU")})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                      Message (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred test drive day, weekly budget, or questions..."
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-[#EFBF04] focus:ring-2 focus:ring-[#EFBF04]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#EFBF04] py-3 font-display text-base font-semibold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#d9ab00]"
                  >
                    Submit Quote Request
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </QuoteContext.Provider>
  );
}
