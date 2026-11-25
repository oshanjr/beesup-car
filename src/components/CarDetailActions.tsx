"use client";

import React from "react";
import { Phone } from "lucide-react";
import { useQuote } from "./QuoteProvider";
import { SITE_INFO } from "@/data/site";

export function CarDetailActions({ carTitle }: { carTitle: string }) {
  const { openQuote } = useQuote();

  return (
    <div className="mt-6 space-y-3">
      <button
        type="button"
        onClick={() => openQuote(carTitle, "Rent-to-Own")}
        className="w-full rounded-xl bg-[#EFBF04] py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#d9ab00]"
      >
        Apply for Rent-to-Own
      </button>
      <button
        type="button"
        onClick={() => openQuote(carTitle, "Buy Outright")}
        className="w-full rounded-xl bg-[#0B0E14] py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-slate-800"
      >
        Book Test Drive / Buy
      </button>
      <a
        href={SITE_INFO.phones.primaryHref}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
      >
        <Phone className="h-4 w-4 text-[#C99A00]" />
        Call {SITE_INFO.phones.primary}
      </a>
    </div>
  );
}
