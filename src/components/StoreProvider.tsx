"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CARS, type Car } from "@/data/cars";
import { SITE_INFO } from "@/data/site";

export interface ApplicationRecord {
  id: string;
  createdAt: string;
  carSlug: string;
  carTitle: string;
  plan: string;
  termMonths: string;
  depositAud: string;
  hub: string;
  rideshareUse: string;
  fullName: string;
  email: string;
  mobile: string;
  suburb: string;
  licenceNumber: string;
  visaStatus: string;
  employmentType: string;
  weeklyIncome: string;
  docsCount: number;
  status: "Pending Review" | "ID Verified" | "Approved" | "Contract Active" | "Declined";
}

export interface QuoteRecord {
  id: string;
  createdAt: string;
  type: "Quote" | "Contact";
  name: string;
  phone: string;
  email: string;
  hub: string;
  plan: string;
  carTitle: string;
  notes: string;
  status: "New" | "Contacted" | "Test Drive Booked" | "Closed";
}

export interface ServiceAlert {
  id: string;
  carTitle: string;
  hub: string;
  alertType: "VicRoads Rego Renewal" | "Routine Service" | "RWC Inspection";
  dueDate: string;
  status: "Due Soon" | "Scheduled" | "Completed";
}

export interface SiteContentState {
  tagline: string;
  description: string;
  email: string;
  primaryPhone: string;
  secondaryPhone: string;
  dandenongAddress: string;
  wyndhamAddress: string;
  director: string;
  stats: { value: string; label: string }[];
  heroSlides: { eyebrow: string; headline: string; subtext: string }[];
  testimonials: {
    name: string;
    location: string;
    rating: number;
    plan: string;
    quote: string;
  }[];
}

const DEFAULT_SITE_CONTENT: SiteContentState = {
  tagline: SITE_INFO.tagline,
  description: SITE_INFO.description,
  email: SITE_INFO.email,
  primaryPhone: SITE_INFO.phones.primary,
  secondaryPhone: SITE_INFO.phones.secondary,
  dandenongAddress: SITE_INFO.locations[0].address,
  wyndhamAddress: SITE_INFO.locations[1].address,
  director: SITE_INFO.director,
  stats: SITE_INFO.stats.map((s) => ({ ...s })),
  heroSlides: SITE_INFO.heroSlides.map((h) => ({ ...h })),
  testimonials: SITE_INFO.testimonials.map((t) => ({ ...t })),
};

const INITIAL_APPLICATIONS: ApplicationRecord[] = [];

const INITIAL_QUOTES: QuoteRecord[] = [];

const INITIAL_ALERTS: ServiceAlert[] = [];

interface StoreContextValue {
  cars: Car[];
  siteContent: SiteContentState;
  applications: ApplicationRecord[];
  quotes: QuoteRecord[];
  serviceAlerts: ServiceAlert[];
  addCar: (car: Car) => void;
  updateCar: (slug: string, patch: Partial<Car>) => void;
  deleteCar: (slug: string) => void;
  updateSiteContent: (patch: Partial<SiteContentState>) => void;
  addApplication: (app: Omit<ApplicationRecord, "createdAt" | "status">) => void;
  updateApplicationStatus: (
    id: string,
    status: ApplicationRecord["status"]
  ) => void;
  addQuote: (q: Omit<QuoteRecord, "id" | "createdAt" | "status">) => void;
  updateQuoteStatus: (id: string, status: QuoteRecord["status"]) => void;
  updateServiceAlertStatus: (
    id: string,
    status: ServiceAlert["status"]
  ) => void;
  resetAllData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEY = "beesup_au_portal_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cars, setCars] = useState<Car[]>([]);
  const [siteContent, setSiteContent] =
    useState<SiteContentState>(DEFAULT_SITE_CONTENT);
  const [applications, setApplications] =
    useState<ApplicationRecord[]>(INITIAL_APPLICATIONS);
  const [quotes, setQuotes] = useState<QuoteRecord[]>(INITIAL_QUOTES);
  const [serviceAlerts, setServiceAlerts] =
    useState<ServiceAlert[]>(INITIAL_ALERTS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.cars)) setCars(parsed.cars);
          if (parsed.siteContent) setSiteContent(parsed.siteContent);
          if (Array.isArray(parsed.applications))
            setApplications(parsed.applications);
          if (Array.isArray(parsed.quotes)) setQuotes(parsed.quotes);
          if (Array.isArray(parsed.serviceAlerts))
            setServiceAlerts(parsed.serviceAlerts);
        }
      } catch {
        // Ignore storage read errors
      } finally {
        setHydrated(true);
      }
    });

    fetch("/api/store")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (!data?.connected) {
          setCars((prev) => (prev.length === 0 ? CARS : prev));
          return;
        }
        if (Array.isArray(data.cars)) setCars(data.cars);
        if (data.siteContent) setSiteContent(data.siteContent);
        if (Array.isArray(data.applications))
          setApplications(data.applications);
        if (Array.isArray(data.quotes)) setQuotes(data.quotes);
        if (Array.isArray(data.serviceAlerts))
          setServiceAlerts(data.serviceAlerts);
      })
      .catch(() => {
        setCars((prev) => (prev.length === 0 ? CARS : prev));
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cars,
          siteContent,
          applications,
          quotes,
          serviceAlerts,
        })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [hydrated, cars, siteContent, applications, quotes, serviceAlerts]);

  const addCar = (car: Car) => {
    setCars((prev) => [car, ...prev]);
    void fetch("/api/cars", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(car),
    }).catch(() => {});
  };

  const updateCar = (slug: string, patch: Partial<Car>) => {
    setCars((prev) =>
      prev.map((c) => (c.slug === slug ? { ...c, ...patch } : c))
    );
    void fetch(`/api/cars/${encodeURIComponent(slug)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    }).catch(() => {});
  };

  const deleteCar = (slug: string) => {
    setCars((prev) => prev.filter((c) => c.slug !== slug));
    void fetch(`/api/cars/${encodeURIComponent(slug)}`, {
      method: "DELETE",
    }).catch(() => {});
  };

  const updateSiteContent = (patch: Partial<SiteContentState>) => {
    setSiteContent((prev) => {
      const next = { ...prev, ...patch };
      void fetch("/api/site-content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      }).catch(() => {});
      return next;
    });
  };

  const addApplication = (
    app: Omit<ApplicationRecord, "createdAt" | "status">
  ) => {
    const record: ApplicationRecord = {
      ...app,
      createdAt: new Date().toISOString().slice(0, 10),
      status: "Pending Review",
    };
    setApplications((prev) => [record, ...prev]);
    void fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    }).catch(() => {});
  };

  const updateApplicationStatus = (
    id: string,
    status: ApplicationRecord["status"]
  ) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    void fetch(`/api/applications/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).catch(() => {});
  };

  const addQuote = (q: Omit<QuoteRecord, "id" | "createdAt" | "status">) => {
    const record: QuoteRecord = {
      ...q,
      id: `QT-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString().slice(0, 10),
      status: "New",
    };
    setQuotes((prev) => [record, ...prev]);
    void fetch("/api/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    }).catch(() => {});
  };

  const updateQuoteStatus = (id: string, status: QuoteRecord["status"]) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === id ? { ...q, status } : q))
    );
    void fetch(`/api/quotes/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).catch(() => {});
  };

  const updateServiceAlertStatus = (
    id: string,
    status: ServiceAlert["status"]
  ) => {
    setServiceAlerts((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );
    void fetch(`/api/service-alerts/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).catch(() => {});
  };

  const resetAllData = () => {
    setCars(CARS);
    setSiteContent(DEFAULT_SITE_CONTENT);
    setApplications(INITIAL_APPLICATIONS);
    setQuotes(INITIAL_QUOTES);
    setServiceAlerts(INITIAL_ALERTS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <StoreContext.Provider
      value={{
        cars,
        siteContent,
        applications,
        quotes,
        serviceAlerts,
        addCar,
        updateCar,
        deleteCar,
        updateSiteContent,
        addApplication,
        updateApplicationStatus,
        addQuote,
        updateQuoteStatus,
        updateServiceAlertStatus,
        resetAllData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
