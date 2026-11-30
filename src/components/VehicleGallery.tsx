"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function VehicleGallery({
  title,
  images,
}: {
  title: string;
  images: string[];
}) {
  const gallery = images.length > 0 ? images : ["/logo.jpg"];
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () =>
    setActiveIdx((i) => (i - 1 + gallery.length) % gallery.length);
  const next = () => setActiveIdx((i) => (i + 1) % gallery.length);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm">
        <Image
          src={gallery[activeIdx]}
          alt={`${title} — photo ${activeIdx + 1}`}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
          priority
        />

        {gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#0B0E14]/75 p-2 text-white backdrop-blur transition hover:bg-[#EFBF04] hover:text-[#0B0E14]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#0B0E14]/75 p-2 text-white backdrop-blur transition hover:bg-[#EFBF04] hover:text-[#0B0E14]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-[#0B0E14]/80 px-3 py-1 text-xs font-semibold text-white">
              {activeIdx + 1} / {gallery.length}
            </span>
          </>
        )}
      </div>

      {gallery.length > 1 && (
        <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-5">
          {gallery.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative aspect-[16/10] overflow-hidden rounded-xl border-2 transition ${
                idx === activeIdx
                  ? "border-[#EFBF04] ring-2 ring-[#EFBF04]/30"
                  : "border-slate-200 opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={`${title} thumbnail ${idx + 1}`}
                fill
                sizes="160px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
