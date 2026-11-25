"use client";

import React from "react";
import { useQuote } from "./QuoteProvider";

export function AboutQuoteButton() {
  const { openQuote } = useQuote();
  return (
    <button
      type="button"
      onClick={() => openQuote()}
      className="rounded-xl bg-[#EFBF04] px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#d9ab00]"
    >
      Get a Quote
    </button>
  );
}
