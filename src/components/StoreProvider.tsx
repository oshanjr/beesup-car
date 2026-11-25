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

const INITIAL_APPLICATIONS: ApplicationRecord[] = [
  {
    id: "BSP-AU-482910",
    createdAt: "2026-11-24",
    carSlug: "toyota-camry-hybrid-2022",
    carTitle: "Toyota Camry Hybrid 2022",
    plan: "Rent-to-Own",
    termMonths: "36",
    depositAud: "1500",
    hub: "Dandenong VIC 3175",
    rideshareUse: "Rideshare (Uber / DiDi)",
    fullName: "Arjun Patel",
    email: "arjun.patel@example.com.au",
    mobile: "0412 889 341",
    suburb: "Clayton VIC 3168",
    licenceNumber: "048291044",
    visaStatus: "Temporary Work / Graduate Visa (485/482)",
    employmentType: "Rideshare / Delivery ABN",
    weeklyIncome: "1450",
    docsCount: 4,
    status: "ID Verified",
  },
  {
    id: "BSP-AU-391042",
    createdAt: "2026-11-23",
    carSlug: "mitsubishi-lancer-es-sport-2015",
    carTitle: "Mitsubishi Lancer ES Sport 2015",
    plan: "Rent-to-Own",
    termMonths: "24",
    depositAud: "800",
    hub: "Wyndham Vale VIC 3024",
    rideshareUse: "Personal / Commuting",
    fullName: "Chloe Nguyen",
    email: "chloe.n@example.com.au",
    mobile: "0433 190 772",
    suburb: "Werribee VIC 3030",
    licenceNumber: "039104211",
    visaStatus: "Australian Citizen / PR",
    employmentType: "Full-Time / Part-Time",
    weeklyIncome: "1100",
    docsCount: 3,
    status: "Pending Review",
  },
];

const INITIAL_QUOTES: QuoteRecord[] = [
  {
    id: "QT-9012",
    createdAt: "2026-11-25",
    type: "Quote",
    name: "Liam Robinson",
    phone: "0422 510 884",
    email: "liam.r@example.com.au",
    hub: "Dandenong VIC 3175",
    plan: "Buy Outright",
    carTitle: "Toyota LandCruiser Prado 2013",
    notes: "Interested in inspecting the Prado this Saturday morning.",
    status: "New",
  },
  {
    id: "QT-8988",
    createdAt: "2026-11-24",
    type: "Contact",
    name: "Sarah Jenkins",
    phone: "0408 312 665",
    email: "sarah.j@example.com.au",
    hub: "Wyndham Vale VIC 3024",
    plan: "Rental",
    carTitle: "Toyota Yaris 2008",
    notes: "Looking for a 3-month student rental near Werribee.",
    status: "Contacted",
  },
];

const INITIAL_ALERTS: ServiceAlert[] = [
  {
    id: "SRV-101",
    carTitle: "Toyota Hiace 2010 LWB Manual",
    hub: "Dandenong VIC",
    alertType: "VicRoads Rego Renewal",
    dueDate: "2026-12-10",
    status: "Due Soon",
  },
  {
    id: "SRV-102",
    carTitle: "Toyota Camry Hybrid 2022",
    hub: "Dandenong VIC",
    alertType: "Routine Service",
    dueDate: "2026-12-18",
    status: "Scheduled",
  },
  {
    id: "SRV-103",
    carTitle: "Audi A5 Sedan 2010",
    hub: "Dandenong VIC",
    alertType: "RWC Inspection",
    dueDate: "2026-12-02",
    status: "Due Soon",
  },
];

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
  const [cars, setCars] = useState<Car[]>(CARS);
  const [siteContent, setSiteContent] =
    useState<SiteContentState>(DEFAULT_SITE_CONTENT);
  const [applications, setApplications] =
    useState<ApplicationRecord[]>(INITIAL_APPLICATIONS);
  const [quotes, setQuotes] = useState<QuoteRecord[]>(INITIAL_QUOTES);
  const [serviceAlerts, setServiceAlerts] =
    useState<ServiceAlert[]>(INITIAL_ALERTS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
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

  const addCar = (car: Car) => setCars((prev) => [car, ...prev]);

  const updateCar = (slug: string, patch: Partial<Car>) =>
    setCars((prev) =>
      prev.map((c) => (c.slug === slug ? { ...c, ...patch } : c))
    );

  const deleteCar = (slug: string) =>
    setCars((prev) => prev.filter((c) => c.slug !== slug));

  const updateSiteContent = (patch: Partial<SiteContentState>) =>
    setSiteContent((prev) => ({ ...prev, ...patch }));

  const addApplication = (
    app: Omit<ApplicationRecord, "createdAt" | "status">
  ) =>
    setApplications((prev) => [
      {
        ...app,
        createdAt: new Date().toISOString().slice(0, 10),
        status: "Pending Review",
      },
      ...prev,
    ]);

  const updateApplicationStatus = (
    id: string,
    status: ApplicationRecord["status"]
  ) =>
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );

  const addQuote = (q: Omit<QuoteRecord, "id" | "createdAt" | "status">) =>
    setQuotes((prev) => [
      {
        ...q,
        id: `QT-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString().slice(0, 10),
        status: "New",
      },
      ...prev,
    ]);

  const updateQuoteStatus = (id: string, status: QuoteRecord["status"]) =>
    setQuotes((prev) =>
      prev.map((q) => (q.id === id ? { ...q, status } : q))
    );

  const updateServiceAlertStatus = (
    id: string,
    status: ServiceAlert["status"]
  ) =>
    setServiceAlerts((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    );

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
