"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  FileText,
  FileUp,
  Phone,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import type { Car } from "@/data/cars";
import { SITE_INFO } from "@/data/site";
import { useStore } from "./StoreProvider";

interface UploadedDoc {
  category: string;
  fileName: string;
  sizeKb: number;
}

export function VehicleApplyForm({ car }: { car: Car }) {
  const { addApplication } = useStore();
  const searchParams = useSearchParams();

  const [plan, setPlan] = useState(searchParams.get("plan") ?? "Rent-to-Own");
  const [termMonths, setTermMonths] = useState(
    searchParams.get("term") ?? "36"
  );
  const [depositAud, setDepositAud] = useState(
    searchParams.get("deposit") ?? String(car.depositAud)
  );
  const [rideshareUse, setRideshareUse] = useState("Personal / Commuting");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [suburb, setSuburb] = useState("");
  const [licenceNumber, setLicenceNumber] = useState("");
  const [visaStatus, setVisaStatus] = useState("Australian Citizen / PR");
  const [employmentType, setEmploymentType] = useState("Full-Time / Part-Time");
  const [weeklyIncome, setWeeklyIncome] = useState("1200");
  const [docs, setDocs] = useState<UploadedDoc[]>([]);
  const [agreed, setAgreed] = useState(false);
  const [refId, setRefId] = useState("");

  const handleFileAdd = (category: string, files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    setDocs((prev) => [
      ...prev.filter((d) => d.category !== category),
      {
        category,
        fileName: file.name,
        sizeKb: Math.max(1, Math.round(file.size / 1024)),
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `BSP-AU-${Math.floor(100000 + Math.random() * 900000)}`;
    addApplication({
      id: code,
      carSlug: car.slug,
      carTitle: car.title,
      plan,
      termMonths,
      depositAud,
      hub: car.location,
      rideshareUse,
      fullName,
      email,
      mobile,
      suburb,
      licenceNumber,
      visaStatus,
      employmentType,
      weeklyIncome,
      docsCount: docs.length,
    });
    setRefId(code);
  };

  if (car.availability === "Sold") {
    return (
      <div
        id="apply"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <span className="inline-block rounded-full bg-slate-800 px-3 py-1 text-xs font-bold uppercase text-white">
          Sold
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold uppercase text-slate-900">
          This Vehicle Has Been Sold
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Call our Melbourne team to source a similar {car.brand} {car.bodyType}.
        </p>
        <a
          href={SITE_INFO.phones.primaryHref}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#EFBF04] py-3 font-display text-sm font-semibold uppercase tracking-wider text-[#0B0E14]"
        >
          <Phone className="h-4 w-4" />
          Call {SITE_INFO.phones.primary}
        </a>
      </div>
    );
  }

  return (
    <div
      id="apply"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      {/* Pricing Summary */}
      <div className="border-b border-slate-100 pb-5">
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

        <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3.5 text-sm">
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
      </div>

      {refId ? (
        <div className="py-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <span className="mt-3 inline-block rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold uppercase text-slate-700">
            Ref: {refId}
          </span>
          <h3 className="mt-3 font-display text-2xl font-bold uppercase text-slate-900">
            Application Received!
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Thanks, <strong>{fullName}</strong>. Our{" "}
            <strong>{car.location}</strong> team has received your{" "}
            <strong>{plan}</strong> application for{" "}
            <strong>{car.title}</strong> and will call you on{" "}
            <strong>{mobile}</strong> shortly.
          </p>
          <button
            type="button"
            onClick={() => setRefId("")}
            className="mt-5 rounded-xl border border-slate-300 px-5 py-2.5 text-xs font-bold uppercase text-slate-700 hover:bg-slate-50"
          >
            Submit Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-wide text-slate-900">
              Apply for This Vehicle
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Fast approval for Rent-to-Own, Rental &amp; Direct Purchase.
            </p>
          </div>

          {/* Plan Selector */}
          <div className="grid grid-cols-3 gap-2">
            {(["Rent-to-Own", "Rental", "Buy Outright"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlan(p)}
                className={`rounded-xl py-2.5 text-[11px] font-bold uppercase tracking-wider transition ${
                  plan === p
                    ? "bg-[#EFBF04] text-[#0B0E14] shadow-sm"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#EFBF04]"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          {plan === "Rent-to-Own" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">
                  Term
                </label>
                <select
                  value={termMonths}
                  onChange={(e) => setTermMonths(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-[#EFBF04]"
                >
                  <option value="12">12 Months</option>
                  <option value="24">24 Months</option>
                  <option value="36">36 Months</option>
                  <option value="48">48 Months</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">
                  Deposit (AUD)
                </label>
                <input
                  type="number"
                  min={500}
                  step={100}
                  value={depositAud}
                  onChange={(e) => setDepositAud(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold outline-none focus:border-[#EFBF04]"
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Legal Name *"
              className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#EFBF04]"
            />
            <input
              type="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Australian Mobile *"
              className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#EFBF04]"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address *"
              className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#EFBF04]"
            />
            <input
              type="text"
              required
              value={suburb}
              onChange={(e) => setSuburb(e.target.value)}
              placeholder="Suburb & Postcode *"
              className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#EFBF04]"
            />
          </div>

          {plan !== "Buy Outright" && (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={licenceNumber}
                  onChange={(e) => setLicenceNumber(e.target.value)}
                  placeholder="VIC / AU Driver Licence No."
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#EFBF04]"
                />
                <select
                  value={visaStatus}
                  onChange={(e) => setVisaStatus(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-medium outline-none focus:border-[#EFBF04]"
                >
                  <option value="Australian Citizen / PR">
                    Australian Citizen / PR
                  </option>
                  <option value="Student Visa (Subclass 500)">
                    Student Visa (500)
                  </option>
                  <option value="Temporary Work / Graduate Visa (485/482)">
                    Work / Graduate Visa (485/482)
                  </option>
                  <option value="Other Valid Australian Visa">
                    Other Valid AU Visa
                  </option>
                </select>
                <select
                  value={employmentType}
                  onChange={(e) => setEmploymentType(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-medium outline-none focus:border-[#EFBF04]"
                >
                  <option value="Full-Time / Part-Time">
                    Full-Time / Part-Time
                  </option>
                  <option value="Rideshare / Delivery ABN">
                    Rideshare / Delivery (ABN)
                  </option>
                  <option value="Self-Employed / Sole Trader">
                    Self-Employed
                  </option>
                  <option value="Student + Casual Work">
                    Student + Casual
                  </option>
                </select>
                <input
                  type="number"
                  min={0}
                  value={weeklyIncome}
                  onChange={(e) => setWeeklyIncome(e.target.value)}
                  placeholder="Weekly Income (AUD)"
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#EFBF04]"
                />
              </div>

              <select
                value={rideshareUse}
                onChange={(e) => setRideshareUse(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-medium outline-none focus:border-[#EFBF04]"
              >
                <option value="Personal / Commuting">
                  Use: Personal / Commuting
                </option>
                <option value="Rideshare (Uber / DiDi)">
                  Use: Rideshare (Uber / DiDi — requires approval)
                </option>
                <option value="Delivery / Commercial">
                  Use: Delivery / Commercial Courier
                </option>
              </select>

              {/* Compact 100 Points of ID Upload */}
              <div className="space-y-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                  Upload ID / Income Docs (Optional now, or bring in-store)
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {[
                    "Driver Licence (Front & Back)",
                    "Passport / Visa Notice",
                    "Payslips / Bank Statement",
                  ].map((cat) => {
                    const existing = docs.find((d) => d.category === cat);
                    return (
                      <label
                        key={cat}
                        className="flex cursor-pointer items-center justify-between rounded-lg bg-white px-3 py-2 text-xs border border-slate-200 hover:border-[#EFBF04]"
                      >
                        <span className="flex items-center gap-2 truncate font-medium text-slate-700">
                          <FileUp className="h-3.5 w-3.5 shrink-0 text-[#C99A00]" />
                          {existing ? (
                            <span className="flex items-center gap-1 text-emerald-700">
                              <FileText className="h-3.5 w-3.5" />
                              {existing.fileName}
                            </span>
                          ) : (
                            cat
                          )}
                        </span>
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          onChange={(e) => handleFileAdd(cat, e.target.files)}
                        />
                        {existing ? (
                          <button
                            type="button"
                            onClick={(ev) => {
                              ev.preventDefault();
                              setDocs((prev) =>
                                prev.filter((d) => d.category !== cat)
                              );
                            }}
                            className="text-slate-400 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <span className="text-[10px] font-bold uppercase text-[#C99A00]">
                            Attach
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          <label className="flex items-start gap-2.5 text-[11px] text-slate-600">
            <input
              type="checkbox"
              required
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#C99A00]"
            />
            <span>
              I agree to {SITE_INFO.legalName} contacting me regarding this{" "}
              {plan} application and Victorian registration terms.
            </span>
          </label>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#EFBF04] py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#d9ab00]"
          >
            <ShieldCheck className="h-4 w-4" />
            Submit {plan} Application
          </button>

          <a
            href={SITE_INFO.phones.primaryHref}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 transition hover:bg-slate-50"
          >
            <Phone className="h-4 w-4 text-[#C99A00]" />
            Or Call {SITE_INFO.phones.primary}
          </a>
        </form>
      )}
    </div>
  );
}
