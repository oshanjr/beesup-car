"use client";

import React from "react";
import { useQuote } from "./QuoteProvider";

export function AboutQuoteButton() {
  const { openQuote } = useQuote();
  return (
    <button
      type="button"
      onClick={() => openQuote()}
      className="rounded-xl bg-[#EE1243] px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#c80d37]"
    >
      Get a Quote
    </button>
  );
}
