"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Car as CarIcon,
  FileCheck2,
  MessageSquare,
  FileEdit,
  Plus,
  Trash2,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  LogOut,
  Menu,
  X,
  Wrench,
  Pencil,
} from "lucide-react";
import {
  useStore,
  type ApplicationRecord,
  type QuoteRecord,
  type ServiceAlert,
} from "@/components/StoreProvider";
import type {
  AvailabilityStatus,
  BodyType,
  Car,
  CarCategory,
  CarCondition,
  FuelType,
} from "@/data/cars";

type AdminTab =
  | "overview"
  | "fleet"
  | "service"
  | "applications"
  | "quotes"
  | "cms";

export default function AdminPanelPage() {
  const {
    cars,
    siteContent,
    applications,
    quotes,
    serviceAlerts,
    addCar,
    updateCar,
    deleteCar,
    updateSiteContent,
    updateApplicationStatus,
    updateQuoteStatus,
    updateServiceAlertStatus,
  } = useStore();

  const [authed, setAuthed] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [adminEmail, setAdminEmail] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [tab, setTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [savedBanner, setSavedBanner] = useState("");

  React.useEffect(() => {
    fetch("/api/admin/session")
      .then((res) => res.json())
      .then((data) => {
        if (data?.authenticated && data?.admin) {
          setAuthed(true);
          setAdminEmail(data.admin.email);
        }
      })
      .catch(() => {})
      .finally(() => setCheckingSession(false));
  }, []);

  // Add / Edit vehicle form state
  const [showAddCar, setShowAddCar] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newBrand, setNewBrand] = useState("Toyota");
  const [newModel, setNewModel] = useState("");
  const [newYear, setNewYear] = useState("2021");
  const [newBody, setNewBody] = useState<BodyType>("Sedan");
  const [newCondition, setNewCondition] = useState<CarCondition>("New Arrival");
  const [newCategory, setNewCategory] = useState<CarCategory>("Daily Drivers");
  const [newTransmission, setNewTransmission] = useState<"Automatic" | "Manual">("Automatic");
  const [newDrivetrain, setNewDrivetrain] = useState<"2WD" | "4WD" | "AWD" | "FWD">("FWD");
  const [newFuel, setNewFuel] = useState<FuelType>("Hybrid");
  const [newOdometer, setNewOdometer] = useState("55000");
  const [newHub, setNewHub] = useState<"Dandenong VIC" | "Wyndham Vale VIC">(
    "Dandenong VIC"
  );
  const [newPrice, setNewPrice] = useState("24900");
  const [newWeeklyRto, setNewWeeklyRto] = useState("215");
  const [newWeeklyRental, setNewWeeklyRental] = useState("180");
  const [newDeposit, setNewDeposit] = useState("1200");
  const [newImage, setNewImage] = useState(
    "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80"
  );
  const [newGallery, setNewGallery] = useState("");
  const [newFeatures, setNewFeatures] = useState(
    "4 Doors, 5 Seats, Reverse Camera, Bluetooth, VicRoads RWC"
  );
  const [newInspectionCert, setNewInspectionCert] = useState("VIC-RWC-2026-9001");
  const [newSummary, setNewSummary] = useState("");
  const [newHighlights, setNewHighlights] = useState(
    "100-Point Beesup mechanical inspection passed\nVicRoads registration ready\nFlexible Rent-to-Own & Rental options"
  );
  const [newRideshare, setNewRideshare] = useState(true);
  const [newFeatured, setNewFeatured] = useState(true);

  const flashSaved = (msg: string) => {
    setSavedBanner(msg);
    setTimeout(() => setSavedBanner(""), 3000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Invalid email or password.");
      } else {
        setAuthed(true);
        setAdminEmail(data.admin?.email ?? email);
        setPassword("");
      }
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    setAuthed(false);
    setAdminEmail("");
  };

  const startEditVehicle = (car: Car) => {
    setEditingSlug(car.slug);
    setNewTitle(car.title);
    setNewBrand(car.brand);
    setNewModel(car.model);
    setNewYear(String(car.year));
    setNewBody(car.bodyType);
    setNewCondition(car.condition);
    setNewCategory(car.category);
    setNewTransmission(car.transmission);
    setNewDrivetrain(car.drivetrain);
    setNewFuel(car.fuelType);
    setNewOdometer(String(car.odometerKm));
    setNewHub(car.location);
    setNewPrice(String(car.priceAud));
    setNewWeeklyRto(String(car.weeklyRentToOwnAud));
    setNewWeeklyRental(String(car.weeklyRentalAud));
    setNewDeposit(String(car.depositAud));
    setNewImage(car.image);
    setNewGallery((car.gallery ?? []).join(", "));
    setNewFeatures((car.features ?? []).join(", "));
    setNewInspectionCert(car.inspectionCert);
    setNewSummary(car.summary);
    setNewHighlights((car.highlights ?? []).join("\n"));
    setNewRideshare(car.rideshareApproved);
    setNewFeatured(car.featured);
    setShowAddCar(true);
  };

  const resetVehicleForm = () => {
    setEditingSlug(null);
    setNewTitle("");
    setNewModel("");
    setNewSummary("");
    setNewGallery("");
    setShowAddCar(false);
  };

  const handleSaveVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const price = Number(newPrice) || 20000;
    const rto = Number(newWeeklyRto) || 195;
    const rental = Number(newWeeklyRental) || Math.max(85, rto - 35);
    const deposit = Number(newDeposit) || 1200;
    const primaryImage =
      newImage.trim() ||
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80";
    const parsedGallery = newGallery
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const gallery =
      parsedGallery.length > 0
        ? Array.from(new Set([primaryImage, ...parsedGallery]))
        : [primaryImage];
    const features = newFeatures
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const highlights = newHighlights
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingSlug) {
      updateCar(editingSlug, {
        title: newTitle.trim(),
        brand: newBrand.trim(),
        model: newModel.trim() || newTitle.trim(),
        year: Number(newYear) || 2021,
        bodyType: newBody,
        condition: newCondition,
        category: newCategory,
        rideshareApproved: newRideshare,
        transmission: newTransmission,
        drivetrain: newDrivetrain,
        fuelType: newFuel,
        odometerKm: Number(newOdometer) || 0,
        location: newHub,
        priceAud: price,
        weeklyRentToOwnAud: rto,
        weeklyRentalAud: rental,
        depositAud: deposit,
        featured: newFeatured,
        image: primaryImage,
        gallery,
        features,
        inspectionCert: newInspectionCert.trim() || "VIC-RWC-2026",
        summary:
          newSummary.trim() ||
          `${newTitle.trim()} available now at Beesup ${newHub}.`,
        highlights,
      });
      flashSaved(`Updated "${newTitle.trim()}" in live inventory.`);
      resetVehicleForm();
      return;
    }

    const slug = `${newTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")}-${Date.now().toString().slice(-4)}`;

    const car: Car = {
      slug,
      title: newTitle.trim(),
      brand: newBrand.trim(),
      model: newModel.trim() || newTitle.trim(),
      year: Number(newYear) || 2021,
      bodyType: newBody,
      condition: newCondition,
      category: newCategory,
      availability: "Available",
      rideshareApproved: newRideshare,
      transmission: newTransmission,
      drivetrain: newDrivetrain,
      fuelType: newFuel,
      odometerKm: Number(newOdometer) || 55000,
      location: newHub,
      priceAud: price,
      weeklyRentToOwnAud: rto,
      weeklyRentalAud: rental,
      depositAud: deposit,
      featured: newFeatured,
      image: primaryImage,
      gallery,
      features,
      inspectionCert:
        newInspectionCert.trim() ||
        `VIC-RWC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      summary:
        newSummary.trim() ||
        `${newTitle.trim()} available now at Beesup ${newHub}.`,
      highlights,
    };

    addCar(car);
    flashSaved(`Added "${car.title}" to live inventory.`);
    resetVehicleForm();
  };

  if (checkingSession) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#0B0E14] text-sm text-slate-300">
        Checking admin session...
      </section>
    );
  }

  if (!authed) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#0B0E14] px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-white p-8 shadow-2xl">
          <div className="relative mx-auto h-14 w-40 overflow-hidden">
            <Image
              src="/logo.jpg"
              alt="Beesup Australia"
              fill
              sizes="160px"
              className="scale-125 object-cover object-center"
            />
          </div>
          <h1 className="mt-2 text-center font-display text-2xl font-bold uppercase tracking-wide text-slate-900">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-center text-sm text-slate-500">
            Sign in with your Beesup Admin account
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your admin email"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-[#EFBF04]"
              />
              {authError && (
                <p className="mt-1.5 text-xs font-medium text-[#C99A00]">
                  {authError}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-xl bg-[#EFBF04] py-3 font-display text-sm font-semibold uppercase tracking-wider text-[#0B0E14] transition hover:bg-[#d9ab00] disabled:opacity-60"
            >
              {loggingIn ? "Signing In..." : "Sign In to Dashboard"}
            </button>
            <Link
              href="/"
              className="block pt-2 text-center text-xs font-semibold text-slate-400 hover:text-[#C99A00]"
            >
              ← Back to Public Website
            </Link>
          </form>
        </div>
      </section>
    );
  }

  const availableCount = cars.filter((c) => c.availability === "Available").length;
  const pendingApps = applications.filter(
    (a) => a.status === "Pending Review" || a.status === "ID Verified"
  ).length;
  const newQuotes = quotes.filter((q) => q.status === "New").length;
  const dueAlerts = serviceAlerts.filter((s) => s.status === "Due Soon").length;

  const navItems: {
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
    { id: "fleet", label: "Fleet & Inventory", icon: CarIcon, badge: cars.length },
    {
      id: "service",
      label: "Service & Rego Alerts",
      icon: Wrench,
      badge: dueAlerts,
    },
    {
      id: "applications",
      label: "Applications",
      icon: FileCheck2,
      badge: pendingApps,
    },
    { id: "quotes", label: "Quotes & Leads", icon: MessageSquare, badge: newQuotes },
    { id: "cms", label: "Content Management", icon: FileEdit },
  ];

  const activeTitle = navItems.find((n) => n.id === tab)?.label ?? "Dashboard";

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0B0E14] text-slate-300">
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="rounded-xl bg-white px-2.5 py-1 shadow-sm">
            <div className="relative h-9 w-28 overflow-hidden">
              <Image
                src="/logo.jpg"
                alt="Beesup Australia"
                fill
                sizes="112px"
                className="scale-125 object-cover object-center"
              />
            </div>
          </div>
          <span className="rounded bg-[#EFBF04]/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#EFBF04]">
            Admin
          </span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1.5 px-3 py-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setSidebarOpen(false);
              }}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-xs font-bold uppercase tracking-wider transition ${
                active
                  ? "bg-[#EFBF04] text-[#0B0E14] shadow-lg shadow-[#EFBF04]/20"
                  : "text-slate-400 hover:bg-slate-800/80 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </span>
              {typeof item.badge === "number" && item.badge > 0 && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-800 text-[#EFBF04]"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-slate-800 p-4">
        <Link
          href="/"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-white hover:text-white"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          View Live Website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800/80 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-[#EFBF04] hover:text-[#0B0E14]"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out ({adminEmail || "Admin"})
        </button>
        <p className="pt-1 text-center text-[11px] text-slate-500">
          Developed by{" "}
          <a
            href="https://oshanjr.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#EFBF04] hover:text-white"
          >
            oshanjr
          </a>
        </p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-68 shrink-0 lg:block">{sidebarContent}</aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Dashboard Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-xl font-bold uppercase tracking-wide text-slate-900 sm:text-2xl">
                {activeTitle}
              </h1>
              <p className="text-xs text-slate-500">
                Beesup Pty Ltd • Dandenong &amp; Wyndham Vale, VIC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 sm:inline-block">
              PostgreSQL Live
            </span>
            <button
              type="button"
              onClick={() => {
                setTab("fleet");
                setShowAddCar(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#EFBF04] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0B0E14] hover:bg-[#d9ab00]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Vehicle
            </button>
          </div>
        </header>

        <div className="flex-1 p-4 sm:p-8">
          {savedBanner && (
            <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {savedBanner}
            </div>
          )}

          {/* OVERVIEW TAB */}
          {tab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Available Fleet
                  </span>
                  <div className="mt-2 font-display text-4xl font-bold text-slate-900">
                    {availableCount} / {cars.length}
                  </div>
                  <p className="mt-1 text-xs text-emerald-600">
                    Dandenong &amp; Wyndham Vale
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Active Applications
                  </span>
                  <div className="mt-2 font-display text-4xl font-bold text-[#C99A00]">
                    {pendingApps}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Rent-to-Own &amp; Rental queue
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    New Quote Leads
                  </span>
                  <div className="mt-2 font-display text-4xl font-bold text-slate-900">
                    {newQuotes}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Awaiting Melbourne callback
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Rego &amp; Service Alerts
                  </span>
                  <div className="mt-2 font-display text-4xl font-bold text-amber-600">
                    {dueAlerts}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Due soon across fleet
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold uppercase text-slate-900">
                      Recent Online Applications
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab("applications")}
                      className="text-xs font-bold text-[#C99A00]"
                    >
                      View All
                    </button>
                  </div>
                  <div className="mt-4 space-y-3">
                    {applications.slice(0, 4).map((app) => (
                      <div
                        key={app.id}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-sm"
                      >
                        <div>
                          <div className="font-bold text-slate-900">
                            {app.fullName} — {app.carTitle}
                          </div>
                          <div className="text-xs text-slate-500">
                            {app.id} • {app.plan} ({app.termMonths} mo) •{" "}
                            {app.hub}
                          </div>
                        </div>
                        <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700">
                          {app.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold uppercase text-slate-900">
                      Upcoming Rego &amp; Service Alerts
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab("service")}
                      className="text-xs font-bold text-[#C99A00]"
                    >
                      Manage Alerts
                    </button>
                  </div>
                  <div className="mt-4 space-y-3">
                    {serviceAlerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-sm"
                      >
                        <div className="flex items-start gap-2.5">
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                          <div>
                            <div className="font-bold text-slate-900">
                              {alert.carTitle}
                            </div>
                            <div className="text-xs text-slate-500">
                              {alert.alertType} • Due {alert.dueDate}
                            </div>
                          </div>
                        </div>
                        <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800">
                          {alert.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FLEET & INVENTORY TAB */}
          {tab === "fleet" && (
            <div className="space-y-6">
              {showAddCar && (
                <form
                  onSubmit={handleSaveVehicle}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="font-display text-lg font-bold uppercase text-slate-900">
                    {editingSlug
                      ? "Edit Vehicle Details"
                      : "Add Vehicle to Melbourne Inventory"}
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Vehicle Title (e.g. Honda Civic 2020) *"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#EFBF04]"
                    />
                    <input
                      type="text"
                      value={newBrand}
                      onChange={(e) => setNewBrand(e.target.value)}
                      placeholder="Brand (e.g. Toyota)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#EFBF04]"
                    />
                    <input
                      type="text"
                      value={newModel}
                      onChange={(e) => setNewModel(e.target.value)}
                      placeholder="Model Trim (e.g. Ascent Hybrid)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#EFBF04]"
                    />
                    <input
                      type="number"
                      value={newYear}
                      onChange={(e) => setNewYear(e.target.value)}
                      placeholder="Year"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#EFBF04]"
                    />
                    <select
                      value={newBody}
                      onChange={(e) => setNewBody(e.target.value as BodyType)}
                      className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                    >
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Hatchback">Hatchback</option>
                      <option value="Van">Van</option>
                      <option value="Coupe">Coupe</option>
                      <option value="Wagon">Wagon</option>
                    </select>
                    <select
                      value={newFuel}
                      onChange={(e) => setNewFuel(e.target.value as FuelType)}
                      className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                    >
                      <option value="Petrol">Petrol</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="Diesel">Diesel</option>
                      <option value="EV">EV</option>
                    </select>
                    <select
                      value={newTransmission}
                      onChange={(e) =>
                        setNewTransmission(
                          e.target.value as "Automatic" | "Manual"
                        )
                      }
                      className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                    >
                      <option value="Automatic">Automatic</option>
                      <option value="Manual">Manual</option>
                    </select>
                    <select
                      value={newDrivetrain}
                      onChange={(e) =>
                        setNewDrivetrain(
                          e.target.value as "2WD" | "4WD" | "AWD" | "FWD"
                        )
                      }
                      className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                    >
                      <option value="FWD">FWD</option>
                      <option value="2WD">2WD</option>
                      <option value="4WD">4WD</option>
                      <option value="AWD">AWD</option>
                    </select>
                    <input
                      type="number"
                      value={newOdometer}
                      onChange={(e) => setNewOdometer(e.target.value)}
                      placeholder="Odometer (km)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    <select
                      value={newCondition}
                      onChange={(e) =>
                        setNewCondition(e.target.value as CarCondition)
                      }
                      className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                    >
                      <option value="New Arrival">New Arrival</option>
                      <option value="Used">Used</option>
                    </select>
                    <select
                      value={newCategory}
                      onChange={(e) =>
                        setNewCategory(e.target.value as CarCategory)
                      }
                      className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                    >
                      <option value="Daily Drivers">Daily Drivers</option>
                      <option value="SUVs">SUVs</option>
                      <option value="Student Cars">Student Cars</option>
                      <option value="Luxury Cars">Luxury Cars</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                    <select
                      value={newHub}
                      onChange={(e) =>
                        setNewHub(
                          e.target.value as "Dandenong VIC" | "Wyndham Vale VIC"
                        )
                      }
                      className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                    >
                      <option value="Dandenong VIC">Dandenong VIC</option>
                      <option value="Wyndham Vale VIC">Wyndham Vale VIC</option>
                    </select>
                    <input
                      type="number"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="Outright Price (AUD)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="number"
                      value={newWeeklyRto}
                      onChange={(e) => setNewWeeklyRto(e.target.value)}
                      placeholder="Weekly Rent-to-Own (AUD)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="number"
                      value={newWeeklyRental}
                      onChange={(e) => setNewWeeklyRental(e.target.value)}
                      placeholder="Weekly Rental (AUD)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="number"
                      value={newDeposit}
                      onChange={(e) => setNewDeposit(e.target.value)}
                      placeholder="Deposit (AUD)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      value={newInspectionCert}
                      onChange={(e) => setNewInspectionCert(e.target.value)}
                      placeholder="Inspection Cert (e.g. VIC-RWC-2026-9001)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    <div className="flex items-center gap-4 rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs font-medium">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={newRideshare}
                          onChange={(e) => setNewRideshare(e.target.checked)}
                          className="h-4 w-4 accent-[#C99A00]"
                        />
                        Uber / DiDi
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={newFeatured}
                          onChange={(e) => setNewFeatured(e.target.checked)}
                          className="h-4 w-4 accent-[#C99A00]"
                        />
                        Featured
                      </label>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="url"
                      value={newImage}
                      onChange={(e) => setNewImage(e.target.value)}
                      placeholder="Primary Image URL"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      value={newGallery}
                      onChange={(e) => setNewGallery(e.target.value)}
                      placeholder="Extra Gallery Image URLs (comma-separated)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="text"
                      value={newFeatures}
                      onChange={(e) => setNewFeatures(e.target.value)}
                      placeholder="Features (comma-separated: 4 Doors, 5 Seats, Reverse Camera)"
                      className="sm:col-span-2 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                    <textarea
                      rows={2}
                      value={newSummary}
                      onChange={(e) => setNewSummary(e.target.value)}
                      placeholder="Vehicle Description / Summary"
                      className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                    <textarea
                      rows={2}
                      value={newHighlights}
                      onChange={(e) => setNewHighlights(e.target.value)}
                      placeholder="Highlights (one per line)"
                      className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                    />
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button
                      type="submit"
                      className="rounded-xl bg-[#EFBF04] px-5 py-2.5 text-xs font-bold uppercase text-[#0B0E14]"
                    >
                      {editingSlug ? "Update Vehicle" : "Save Vehicle"}
                    </button>
                    <button
                      type="button"
                      onClick={resetVehicleForm}
                      className="rounded-xl border border-slate-300 px-5 py-2.5 text-xs font-bold uppercase text-slate-600"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-4 py-3.5">Vehicle</th>
                      <th className="px-4 py-3.5">Hub</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5">Price (AUD)</th>
                      <th className="px-4 py-3.5">RTO / wk</th>
                      <th className="px-4 py-3.5">Uber/DiDi</th>
                      <th className="px-4 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {cars.map((car) => (
                      <tr key={car.slug} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3.5 font-semibold text-slate-900">
                          {car.title}
                          <span className="block text-xs font-normal text-slate-400">
                            {car.bodyType} • {car.fuelType} •{" "}
                            {car.odometerKm.toLocaleString("en-AU")} km
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-600">
                          {car.location}
                        </td>
                        <td className="px-4 py-3.5">
                          <select
                            value={car.availability}
                            onChange={(e) => {
                              updateCar(car.slug, {
                                availability: e.target
                                  .value as AvailabilityStatus,
                              });
                              flashSaved(`Updated status for ${car.title}.`);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold"
                          >
                            <option value="Available">Available</option>
                            <option value="Reserved">Reserved</option>
                            <option value="Sold">Sold</option>
                          </select>
                        </td>
                        <td className="px-4 py-3.5">
                          <input
                            type="number"
                            value={car.priceAud}
                            onChange={(e) =>
                              updateCar(car.slug, {
                                priceAud: Number(e.target.value) || 0,
                              })
                            }
                            className="w-24 rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold"
                          />
                        </td>
                        <td className="px-4 py-3.5">
                          <input
                            type="number"
                            value={car.weeklyRentToOwnAud}
                            onChange={(e) =>
                              updateCar(car.slug, {
                                weeklyRentToOwnAud: Number(e.target.value) || 0,
                              })
                            }
                            className="w-20 rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold"
                          />
                        </td>
                        <td className="px-4 py-3.5">
                          <input
                            type="checkbox"
                            checked={car.rideshareApproved}
                            onChange={(e) =>
                              updateCar(car.slug, {
                                rideshareApproved: e.target.checked,
                              })
                            }
                            className="h-4 w-4 accent-[#C99A00]"
                          />
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            <Link
                              href={`/cars/${car.slug}`}
                              target="_blank"
                              aria-label={`View ${car.title}`}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => startEditVehicle(car)}
                              aria-label={`Edit ${car.title}`}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-amber-50 hover:text-[#C99A00]"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                deleteCar(car.slug);
                                flashSaved(`Removed ${car.title}.`);
                              }}
                              aria-label={`Delete ${car.title}`}
                              className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SERVICE & REGO ALERTS TAB */}
          {tab === "service" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-bold uppercase text-slate-900">
                VicRoads Rego &amp; Service Interval Alerts
              </h2>
              <div className="mt-4 space-y-3">
                {serviceAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm"
                  >
                    <div>
                      <div className="font-bold text-slate-900">
                        {alert.carTitle}
                      </div>
                      <div className="text-xs text-slate-500">
                        {alert.alertType} • {alert.hub} • Due {alert.dueDate}
                      </div>
                    </div>
                    <select
                      value={alert.status}
                      onChange={(e) => {
                        updateServiceAlertStatus(
                          alert.id,
                          e.target.value as ServiceAlert["status"]
                        );
                        flashSaved(`Updated service alert ${alert.id}.`);
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold"
                    >
                      <option value="Due Soon">Due Soon</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* APPLICATIONS TAB */}
          {tab === "applications" && (
            <div className="space-y-4">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="rounded bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
                        {app.id}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold uppercase text-slate-900">
                        {app.fullName} — {app.carTitle}
                      </h3>
                      <p className="text-xs text-slate-500">
                        Submitted {app.createdAt} • {app.hub} • {app.suburb}
                      </p>
                    </div>
                    <select
                      value={app.status}
                      onChange={(e) => {
                        updateApplicationStatus(
                          app.id,
                          e.target.value as ApplicationRecord["status"]
                        );
                        flashSaved(`Updated application ${app.id}.`);
                      }}
                      className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-bold uppercase text-slate-800"
                    >
                      <option value="Pending Review">Pending Review</option>
                      <option value="ID Verified">ID Verified</option>
                      <option value="Approved">Approved</option>
                      <option value="Contract Active">Contract Active</option>
                      <option value="Declined">Declined</option>
                    </select>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-xs sm:grid-cols-4">
                    <div>
                      <span className="text-slate-400">Plan &amp; Term</span>
                      <div className="font-semibold text-slate-800">
                        {app.plan} ({app.termMonths} mo)
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-400">Income &amp; Work</span>
                      <div className="font-semibold text-slate-800">
                        A${app.weeklyIncome}/wk • {app.employmentType}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-400">Licence &amp; Visa</span>
                      <div className="font-semibold text-slate-800">
                        {app.licenceNumber || "Pending"} • {app.visaStatus}
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-400">Contact &amp; Docs</span>
                      <div className="font-semibold text-slate-800">
                        {app.mobile} • {app.docsCount} doc(s)
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* QUOTES & LEADS TAB */}
          {tab === "quotes" && (
            <div className="space-y-4">
              {quotes.map((q) => (
                <div
                  key={q.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#EFBF04]/10 px-2 py-0.5 text-[11px] font-bold uppercase text-[#C99A00]">
                        {q.type}
                      </span>
                      <span className="text-xs text-slate-400">
                        {q.id} • {q.createdAt} • {q.hub}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold uppercase text-slate-900">
                      {q.name} — {q.carTitle}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {q.phone} • {q.email} • Plan: {q.plan}
                    </p>
                    {q.notes && (
                      <p className="mt-2 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-600">
                        &ldquo;{q.notes}&rdquo;
                      </p>
                    )}
                  </div>
                  <select
                    value={q.status}
                    onChange={(e) => {
                      updateQuoteStatus(
                        q.id,
                        e.target.value as QuoteRecord["status"]
                      );
                      flashSaved(`Updated lead ${q.id}.`);
                    }}
                    className="shrink-0 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-bold uppercase text-slate-800"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Test Drive Booked">Test Drive Booked</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>
              ))}
            </div>
          )}

          {/* CONTENT MANAGEMENT (CMS) TAB */}
          {tab === "cms" && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-display text-lg font-bold uppercase text-slate-900">
                  Business &amp; Australian Hub Details
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-500">
                      Primary Tagline
                    </label>
                    <input
                      type="text"
                      value={siteContent.tagline}
                      onChange={(e) =>
                        updateSiteContent({ tagline: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-500">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={siteContent.email}
                      onChange={(e) =>
                        updateSiteContent({ email: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-500">
                      Dandenong Phone
                    </label>
                    <input
                      type="text"
                      value={siteContent.primaryPhone}
                      onChange={(e) =>
                        updateSiteContent({ primaryPhone: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-500">
                      Dandenong Address
                    </label>
                    <input
                      type="text"
                      value={siteContent.dandenongAddress}
                      onChange={(e) =>
                        updateSiteContent({ dandenongAddress: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-display text-lg font-bold uppercase text-slate-900">
                  Homepage Hero Banner Slides
                </h2>
                <div className="mt-4 space-y-5">
                  {siteContent.heroSlides.map((slide, idx) => (
                    <div
                      key={idx}
                      className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <div className="text-xs font-bold uppercase text-[#C99A00]">
                        Slide 0{idx + 1}
                      </div>
                      <input
                        type="text"
                        value={slide.eyebrow}
                        onChange={(e) => {
                          const next = [...siteContent.heroSlides];
                          next[idx] = { ...slide, eyebrow: e.target.value };
                          updateSiteContent({ heroSlides: next });
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={slide.headline}
                        onChange={(e) => {
                          const next = [...siteContent.heroSlides];
                          next[idx] = { ...slide, headline: e.target.value };
                          updateSiteContent({ heroSlides: next });
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold"
                      />
                      <textarea
                        rows={2}
                        value={slide.subtext}
                        onChange={(e) => {
                          const next = [...siteContent.heroSlides];
                          next[idx] = { ...slide, subtext: e.target.value };
                          updateSiteContent({ heroSlides: next });
                        }}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => flashSaved("CMS changes are live across the site!")}
                className="rounded-xl bg-[#EFBF04] px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-[#0B0E14] hover:bg-[#d9ab00]"
              >
                Save &amp; Publish CMS Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
