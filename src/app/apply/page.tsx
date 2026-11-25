"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  FileUp,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  FileText,
  Trash2,
} from "lucide-react";
import { CARS } from "@/data/cars";
import { SITE_INFO } from "@/data/site";
import { useStore } from "@/components/StoreProvider";

interface UploadedDoc {
  category: string;
  fileName: string;
  sizeKb: number;
}

function ApplyPortalContent() {
  const { cars, addApplication } = useStore();
  const searchParams = useSearchParams();
  const initialCarSlug = searchParams.get("car") ?? CARS[0].slug;
  const initialPlan = searchParams.get("plan") ?? "Rent-to-Own";
  const initialTerm = searchParams.get("term") ?? "36";
  const initialDeposit = searchParams.get("deposit") ?? "1500";

  const [step, setStep] = useState(1);
  const [carSlug, setCarSlug] = useState(initialCarSlug);
  const [plan, setPlan] = useState(initialPlan);
  const [termMonths, setTermMonths] = useState(initialTerm);
  const [depositAud, setDepositAud] = useState(initialDeposit);
  const [hub, setHub] = useState("Dandenong VIC 3175");
  const [rideshareUse, setRideshareUse] = useState("Personal / Commuting");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [suburb, setSuburb] = useState("");
  const [licenceNumber, setLicenceNumber] = useState("");
  const [visaStatus, setVisaStatus] = useState("Australian Citizen / PR");

  const [employmentType, setEmploymentType] = useState("Full-Time / Part-Time");
  const [weeklyIncome, setWeeklyIncome] = useState("1200");
  const [docs, setDocs] = useState<UploadedDoc[]>([]);
  const [agreed, setAgreed] = useState(false);
  const [refId, setRefId] = useState("");

  const selectedCar = cars.find((c) => c.slug === carSlug) ?? cars[0] ?? CARS[0];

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
      carSlug: selectedCar.slug,
      carTitle: selectedCar.title,
      plan,
      termMonths,
      depositAud,
      hub,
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
    setStep(5);
  };

  return (
    <>
      <section className="bg-[#0B0E14] py-12 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-[#EFBF04]">Online Application</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide sm:text-5xl">
            Rent-to-Own &amp; Rental{" "}
            <span className="text-[#C99A00]">Application Portal</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Complete your Australian driver eligibility check and upload your
            100 points of ID securely online.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {step <= 4 && (
            <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { num: 1, label: "Vehicle & Plan" },
                { num: 2, label: "Driver & Visa" },
                { num: 3, label: "Income & ID Docs" },
                { num: 4, label: "Review & Submit" },
              ].map((item) => (
                <div
                  key={item.num}
                  className={`rounded-xl border p-3.5 text-xs font-bold uppercase tracking-wider transition ${
                    step === item.num
                      ? "border-[#EFBF04] bg-[#EFBF04] text-[#0B0E14] shadow-sm"
                      : step > item.num
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-slate-200 bg-white text-slate-400"
                  }`}
                >
                  <span className="block text-[10px] opacity-80">
                    Step 0{item.num}
                  </span>
                  {item.label}
                </div>
              ))}
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-bold uppercase text-slate-900">
                  1. Select Vehicle &amp; Plan Terms
                </h2>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Vehicle
                    </label>
                    <select
                      value={carSlug}
                      onChange={(e) => setCarSlug(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#EFBF04]"
                    >
                      {CARS.filter((c) => c.availability !== "Sold").map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.title} (A${c.weeklyRentToOwnAud}/wk)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Acquisition Plan
                    </label>
                    <select
                      value={plan}
                      onChange={(e) => setPlan(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#EFBF04]"
                    >
                      <option value="Rent-to-Own">Rent-to-Own</option>
                      <option value="Rental">Short / Long-Term Rental</option>
                      <option value="Buy Outright">Buy Outright</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Preferred Term (Months)
                    </label>
                    <select
                      value={termMonths}
                      onChange={(e) => setTermMonths(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#EFBF04]"
                    >
                      <option value="12">12 Months</option>
                      <option value="24">24 Months</option>
                      <option value="36">36 Months</option>
                      <option value="48">48 Months</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Initial Deposit (AUD)
                    </label>
                    <input
                      type="number"
                      min={500}
                      step={100}
                      value={depositAud}
                      onChange={(e) => setDepositAud(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#EFBF04]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Pickup Hub in Victoria
                    </label>
                    <select
                      value={hub}
                      onChange={(e) => setHub(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#EFBF04]"
                    >
                      <option value="Dandenong VIC 3175">
                        Dandenong VIC 3175 (2 Goldlang St)
                      </option>
                      <option value="Wyndham Vale VIC 3024">
                        Wyndham Vale VIC 3024 (62 Fitzrovia Dr)
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Intended Vehicle Use
                    </label>
                    <select
                      value={rideshareUse}
                      onChange={(e) => setRideshareUse(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-[#EFBF04]"
                    >
                      <option value="Personal / Commuting">
                        Personal / Commuting
                      </option>
                      <option value="Rideshare (Uber / DiDi)">
                        Rideshare (Uber / DiDi — requires approval)
                      </option>
                      <option value="Delivery / Commercial">
                        Delivery / Commercial Courier
                      </option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#EFBF04] px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#d9ab00]"
                  >
                    Continue to Driver Details
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-bold uppercase text-slate-900">
                  2. Australian Driver &amp; Visa Details
                </h2>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="As shown on your Driver Licence"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Australian Mobile *
                    </label>
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="04XX XXX XXX"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com.au"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Melbourne Suburb &amp; Postcode *
                    </label>
                    <input
                      type="text"
                      required
                      value={suburb}
                      onChange={(e) => setSuburb(e.target.value)}
                      placeholder="e.g. Clayton VIC 3168"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Australian / VIC Driver Licence No.
                    </label>
                    <input
                      type="text"
                      value={licenceNumber}
                      onChange={(e) => setLicenceNumber(e.target.value)}
                      placeholder="e.g. 041234567"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Residency / Visa Status
                    </label>
                    <select
                      value={visaStatus}
                      onChange={(e) => setVisaStatus(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                    >
                      <option value="Australian Citizen / PR">
                        Australian Citizen / Permanent Resident
                      </option>
                      <option value="Student Visa (Subclass 500)">
                        Student Visa (Subclass 500)
                      </option>
                      <option value="Temporary Work / Graduate Visa (485/482)">
                        Temporary Work / Graduate Visa (485 / 482)
                      </option>
                      <option value="Other Valid Australian Visa">
                        Other Valid Australian Visa
                      </option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#EFBF04] px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#d9ab00]"
                  >
                    Continue to Income &amp; Documents
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-bold uppercase text-slate-900">
                  3. Income &amp; 100 Points of ID Upload
                </h2>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Employment / Income Source
                    </label>
                    <select
                      value={employmentType}
                      onChange={(e) => setEmploymentType(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                    >
                      <option value="Full-Time / Part-Time">
                        Full-Time / Part-Time Employment
                      </option>
                      <option value="Rideshare / Delivery ABN">
                        Rideshare / Delivery Driver (ABN)
                      </option>
                      <option value="Self-Employed / Sole Trader">
                        Self-Employed / Sole Trader
                      </option>
                      <option value="Student + Casual Work">
                        Student + Casual Income
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase text-slate-600">
                      Estimated Net Weekly Income (AUD)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={weeklyIncome}
                      onChange={(e) => setWeeklyIncome(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    "Australian Driver Licence (Front & Back)",
                    "Passport / Visa Grant Notice",
                    "Medicare Card or Utility Bill",
                    "Recent Payslips / Bank Statement (90 Days)",
                  ].map((docCat) => {
                    const existing = docs.find((d) => d.category === docCat);
                    return (
                      <label
                        key={docCat}
                        className="flex cursor-pointer flex-col justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 transition hover:border-[#EFBF04]"
                      >
                        <div className="flex items-start gap-3">
                          <FileUp className="mt-0.5 h-5 w-5 shrink-0 text-[#C99A00]" />
                          <div>
                            <div className="text-xs font-bold uppercase text-slate-800">
                              {docCat}
                            </div>
                            <div className="mt-1 text-[11px] text-slate-500">
                              PDF, JPG, or PNG (max 10MB)
                            </div>
                          </div>
                        </div>
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          onChange={(e) => handleFileAdd(docCat, e.target.files)}
                        />
                        {existing && (
                          <div className="mt-3 flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800">
                            <span className="flex items-center gap-1.5 truncate">
                              <FileText className="h-3.5 w-3.5 shrink-0" />
                              {existing.fileName} ({existing.sizeKb} KB)
                            </span>
                            <button
                              type="button"
                              onClick={(ev) => {
                                ev.preventDefault();
                                setDocs((prev) =>
                                  prev.filter((d) => d.category !== docCat)
                                );
                              }}
                              className="text-slate-400 hover:text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </label>
                    );
                  })}
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#EFBF04] px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#d9ab00]"
                  >
                    Review Application
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="font-display text-2xl font-bold uppercase text-slate-900">
                  4. Review &amp; Submit Application
                </h2>
                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-slate-50 p-5 text-sm sm:grid-cols-2">
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-400">
                      Selected Vehicle
                    </span>
                    <div className="font-semibold text-slate-900">
                      {selectedCar.title}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-400">
                      Plan &amp; Term
                    </span>
                    <div className="font-semibold text-slate-900">
                      {plan} • {termMonths} months (A${depositAud} deposit)
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-400">
                      Applicant
                    </span>
                    <div className="font-semibold text-slate-900">
                      {fullName || "Not provided"} • {mobile || "No mobile"}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-400">
                      Pickup Hub &amp; Docs
                    </span>
                    <div className="font-semibold text-slate-900">
                      {hub} • {docs.length} document(s) attached
                    </div>
                  </div>
                </div>

                <label className="flex items-start gap-3 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#C99A00]"
                  />
                  <span>
                    I confirm the details provided are accurate and consent to{" "}
                    {SITE_INFO.legalName} contacting me regarding vehicle
                    eligibility, VicRoads registration, and Rent-to-Own terms.
                  </span>
                </label>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#EFBF04] px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#d9ab00]"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Submit Application
                  </button>
                </div>
              </form>
            )}

            {step === 5 && (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <span className="mt-4 inline-block rounded-full bg-slate-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-slate-700">
                  Reference: {refId}
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold uppercase text-slate-900">
                  Application Submitted!
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
                  Thanks, <strong>{fullName || "Applicant"}</strong>. Our
                  Melbourne team at <strong>{hub}</strong> has received your{" "}
                  <strong>{plan}</strong> application for{" "}
                  <strong>{selectedCar.title}</strong> and will reach out within
                  1 business day.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/explore-cars"
                    className="rounded-xl bg-[#0B0E14] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0B0E14] hover:bg-[#EFBF04]"
                  >
                    Explore More Cars
                  </Link>
                  <Link
                    href="/"
                    className="rounded-xl border border-slate-300 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default function ApplyPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-slate-500">
          Loading application portal...
        </div>
      }
    >
      <ApplyPortalContent />
    </Suspense>
  );
}
