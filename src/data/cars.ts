export type BodyType =
  | "Sedan"
  | "SUV"
  | "Hatchback"
  | "Van"
  | "Coupe"
  | "Wagon";

export type CarCondition = "New Arrival" | "Used";
export type CarCategory =
  | "SUVs"
  | "Student Cars"
  | "Luxury Cars"
  | "Commercial"
  | "Daily Drivers";
export type AvailabilityStatus = "Available" | "Reserved" | "Sold";
export type FuelType = "Petrol" | "Hybrid" | "Diesel" | "EV";

export interface Car {
  slug: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  bodyType: BodyType;
  condition: CarCondition;
  category: CarCategory;
  availability: AvailabilityStatus;
  rideshareApproved: boolean;
  transmission: "Automatic" | "Manual";
  drivetrain: "2WD" | "4WD" | "AWD" | "FWD";
  fuelType: FuelType;
  odometerKm: number;
  location: "Dandenong VIC" | "Wyndham Vale VIC";
  priceAud: number;
  originalPriceAud?: number;
  weeklyRentToOwnAud: number;
  weeklyRentalAud: number;
  depositAud: number;
  featured: boolean;
  image: string;
  gallery: string[];
  features: string[];
  inspectionCert: string;
  summary: string;
  highlights: string[];
}

export const CARS: Car[] = [
  {
    slug: "toyota-camry-hybrid-2022",
    title: "Toyota Camry Hybrid 2022",
    brand: "Toyota",
    model: "Camry Ascent Hybrid",
    year: 2022,
    bodyType: "Sedan",
    condition: "New Arrival",
    category: "Daily Drivers",
    availability: "Available",
    rideshareApproved: true,
    transmission: "Automatic",
    drivetrain: "FWD",
    fuelType: "Hybrid",
    odometerKm: 42800,
    location: "Dandenong VIC",
    priceAud: 32900,
    originalPriceAud: 34900,
    weeklyRentToOwnAud: 265,
    weeklyRentalAud: 215,
    depositAud: 1500,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    ],
    features: [
      "Apple CarPlay",
      "Android Auto",
      "Reverse Camera",
      "Toyota Safety Sense",
      "Adaptive Cruise",
    ],
    inspectionCert: "VIC-RWC-2026-8841",
    summary:
      "Ultra-efficient Australian favourite ideal for Melbourne commuting, Uber/DiDi rideshare (with approved rideshare policy), or family driving with Toyota Hybrid Synergy Drive.",
    highlights: [
      "4.2L/100km combined fuel economy",
      "VicRoads RWC & full service history",
      "Uber & DiDi eligible under Beesup Rideshare Plan",
      "Available for Outright Purchase, Rental or Rent-to-Own",
    ],
  },
  {
    slug: "toyota-landcruiser-prado-2013",
    title: "Toyota LandCruiser Prado 2013",
    brand: "Toyota",
    model: "LandCruiser Prado GXL",
    year: 2013,
    bodyType: "SUV",
    condition: "Used",
    category: "SUVs",
    availability: "Available",
    rideshareApproved: false,
    transmission: "Automatic",
    drivetrain: "4WD",
    fuelType: "Diesel",
    odometerKm: 168000,
    location: "Dandenong VIC",
    priceAud: 31500,
    originalPriceAud: 33500,
    weeklyRentToOwnAud: 255,
    weeklyRentalAud: 210,
    depositAud: 1500,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    ],
    features: ["7 Seats", "4WD Low Range", "Tow Bar", "Dual-Zone Climate", "Reverse Camera"],
    inspectionCert: "VIC-RWC-2026-7712",
    summary:
      "Built for Victorian highways and weekend Great Ocean Road or High Country adventures. Seven-seat 4WD dependability.",
    highlights: [
      "3.0L Turbo Diesel 4WD capability",
      "7-seater family layout with dual-zone climate",
      "Tow bar & bull bar fitted",
      "100-point Beesup mechanical inspection passed",
    ],
  },
  {
    slug: "audi-a5-sedan-2010",
    title: "Audi A5 Sedan 2010",
    brand: "Audi",
    model: "A5 Sportback",
    year: 2010,
    bodyType: "Sedan",
    condition: "Used",
    category: "Luxury Cars",
    availability: "Reserved",
    rideshareApproved: false,
    transmission: "Automatic",
    drivetrain: "2WD",
    fuelType: "Petrol",
    odometerKm: 112000,
    location: "Dandenong VIC",
    priceAud: 25000,
    originalPriceAud: 26000,
    weeklyRentToOwnAud: 210,
    weeklyRentalAud: 175,
    depositAud: 1200,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
    ],
    features: ["Leather Interior", "Parking Sensors", "Dual-Zone Climate", "Alloy Wheels"],
    inspectionCert: "VIC-RWC-2026-6504",
    summary:
      "Refined German styling and smooth automatic performance at an accessible Melbourne price point.",
    highlights: [
      "Leather-appointed executive interior",
      "2.0L TFSI responsive turbo engine",
      "Dual-zone climate control & parking sensors",
      "Flexible weekly Rent-to-Own plan available",
    ],
  },
  {
    slug: "mitsubishi-lancer-es-sport-2015",
    title: "Mitsubishi Lancer ES Sport 2015",
    brand: "Mitsubishi",
    model: "Lancer ES Sport",
    year: 2015,
    bodyType: "Sedan",
    condition: "New Arrival",
    category: "Student Cars",
    availability: "Available",
    rideshareApproved: true,
    transmission: "Automatic",
    drivetrain: "FWD",
    fuelType: "Petrol",
    odometerKm: 98500,
    location: "Wyndham Vale VIC",
    priceAud: 13900,
    originalPriceAud: 15200,
    weeklyRentToOwnAud: 135,
    weeklyRentalAud: 110,
    depositAud: 800,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80",
    ],
    features: ["Reverse Camera", "Bluetooth", "Alloy Wheels", "Cruise Control"],
    inspectionCert: "VIC-RWC-2026-9012",
    summary:
      "Sporty, reliable, and low-maintenance sedan—a top pick for Melbourne students, delivery drivers, and first-car buyers.",
    highlights: [
      "Reverse camera & Bluetooth connectivity",
      "Alloy wheels & rear spoiler",
      "Economical 2.0L MIVEC engine",
      "Includes Victorian Roadworthy Certificate",
    ],
  },
  {
    slug: "toyota-hiace-2010-lwb",
    title: "Toyota Hiace 2010 LWB Manual",
    brand: "Toyota",
    model: "Hiace LWB",
    year: 2010,
    bodyType: "Van",
    condition: "Used",
    category: "Commercial",
    availability: "Available",
    rideshareApproved: false,
    transmission: "Manual",
    drivetrain: "2WD",
    fuelType: "Diesel",
    odometerKm: 194000,
    location: "Dandenong VIC",
    priceAud: 21900,
    weeklyRentToOwnAud: 195,
    weeklyRentalAud: 165,
    depositAud: 1200,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80",
    ],
    features: ["LWB Cargo Bay", "Cargo Barrier", "Roof Racks", "Dual Sliding Doors"],
    inspectionCert: "VIC-RWC-2026-4418",
    summary:
      "Workhorse Long Wheelbase van ready for Melbourne couriers, tradies, and small business deliveries.",
    highlights: [
      "Spacious LWB cargo bay with dual sliding doors",
      "Proven Toyota 3.0L turbo diesel reliability",
      "Cargo barrier & roof racks ready",
      "Commercial rental & rent-to-own options",
    ],
  },
  {
    slug: "toyota-yaris-2008",
    title: "Toyota Yaris 2008",
    brand: "Toyota",
    model: "Yaris YR",
    year: 2008,
    bodyType: "Hatchback",
    condition: "Used",
    category: "Student Cars",
    availability: "Available",
    rideshareApproved: false,
    transmission: "Automatic",
    drivetrain: "FWD",
    fuelType: "Petrol",
    odometerKm: 134000,
    location: "Wyndham Vale VIC",
    priceAud: 8900,
    weeklyRentToOwnAud: 105,
    weeklyRentalAud: 89,
    depositAud: 600,
    featured: true,
    image:
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80",
    ],
    features: ["6.0L/100km Economy", "Air Conditioning", "Compact Parking", "ABS Brakes"],
    inspectionCert: "VIC-RWC-2026-3309",
    summary:
      "Compact, easy to park in Melbourne CBD, and famously cheap to fuel and insure.",
    highlights: [
      "Low fuel consumption (~6.0L/100km)",
      "Cold A/C & smooth 4-speed automatic",
      "Ideal student or city commuter hatchback",
      "Same-day pickup from Wyndham Vale or Dandenong",
    ],
  },
  {
    slug: "bmw-318i-2004",
    title: "BMW 318i 2004",
    brand: "BMW",
    model: "318i Executive",
    year: 2004,
    bodyType: "Sedan",
    condition: "Used",
    category: "Luxury Cars",
    availability: "Available",
    rideshareApproved: false,
    transmission: "Automatic",
    drivetrain: "2WD",
    fuelType: "Petrol",
    odometerKm: 146000,
    location: "Dandenong VIC",
    priceAud: 9500,
    weeklyRentToOwnAud: 115,
    weeklyRentalAud: 95,
    depositAud: 700,
    featured: false,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
    ],
    features: ["Leather Trim", "Cruise Control", "Climate Control", "Alloy Wheels"],
    inspectionCert: "VIC-RWC-2026-2291",
    summary:
      "Classic E46 European driving dynamics with leather trim and smooth automatic transmission.",
    highlights: [
      "Well-maintained European sedan",
      "Leather seats & cruise control",
      "Fresh service & Victorian RWC",
      "Budget-friendly Rent-to-Own terms",
    ],
  },
  {
    slug: "toyota-tarago-2006",
    title: "Toyota Tarago 2006",
    brand: "Toyota",
    model: "Tarago GLi",
    year: 2006,
    bodyType: "Wagon",
    condition: "Used",
    category: "SUVs",
    availability: "Available",
    rideshareApproved: false,
    transmission: "Automatic",
    drivetrain: "FWD",
    fuelType: "Petrol",
    odometerKm: 175000,
    location: "Wyndham Vale VIC",
    priceAud: 11900,
    weeklyRentToOwnAud: 129,
    weeklyRentalAud: 105,
    depositAud: 800,
    featured: false,
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    ],
    features: ["8 Seats", "Dual-Zone A/C", "Fold-Flat Rear Row", "Power Windows"],
    inspectionCert: "VIC-RWC-2026-5120",
    summary:
      "Spacious 8-seat people mover built for large Melbourne families and airport transfers.",
    highlights: [
      "8-seat configuration with fold-flat rear row",
      "Dual-zone front & rear air conditioning",
      "Reliable Toyota 2.4L VVT-i engine",
      "Great value family mover",
    ],
  },
  {
    slug: "mitsubishi-lancer-coupe-2004",
    title: "Mitsubishi Lancer Coupe 2004",
    brand: "Mitsubishi",
    model: "Lancer GLi Coupe",
    year: 2004,
    bodyType: "Coupe",
    condition: "Used",
    category: "Student Cars",
    availability: "Sold",
    rideshareApproved: false,
    transmission: "Automatic",
    drivetrain: "FWD",
    fuelType: "Petrol",
    odometerKm: 152000,
    location: "Dandenong VIC",
    priceAud: 7500,
    weeklyRentToOwnAud: 95,
    weeklyRentalAud: 79,
    depositAud: 500,
    featured: false,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    ],
    features: ["2-Door Coupe", "Power Steering", "Cold A/C", "Low Weekly Rate"],
    inspectionCert: "VIC-RWC-2026-1988",
    summary:
      "Clean two-door coupe offering ultra-low weekly payments and dependable everyday transport.",
    highlights: [
      "Lowest weekly Rent-to-Own entry point",
      "Automatic transmission & power steering",
      "Roadworthy inspected and ready to drive",
      "Perfect first car in Melbourne",
    ],
  },
  {
    slug: "kia-sportage-sx-2021",
    title: "Kia Sportage SX 2021",
    brand: "Kia",
    model: "Sportage SX",
    year: 2021,
    bodyType: "SUV",
    condition: "New Arrival",
    category: "SUVs",
    availability: "Available",
    rideshareApproved: true,
    transmission: "Automatic",
    drivetrain: "AWD",
    fuelType: "Petrol",
    odometerKm: 54200,
    location: "Wyndham Vale VIC",
    priceAud: 27900,
    originalPriceAud: 29500,
    weeklyRentToOwnAud: 235,
    weeklyRentalAud: 190,
    depositAud: 1400,
    featured: false,
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
    ],
    features: ["Apple CarPlay", "Android Auto", "Lane Keep Assist", "AEB Safety"],
    inspectionCert: "VIC-RWC-2026-9340",
    summary:
      "Modern mid-size Australian family SUV with Apple CarPlay, lane-keep assist, and generous boot space.",
    highlights: [
      "8-inch touchscreen with Apple CarPlay & Android Auto",
      "Autonomous Emergency Braking & Lane Assist",
      "UberXL / DiDi eligible",
      "Flexible Rent-to-Own or Outright Buy",
    ],
  },
];

export const BRANDS = Array.from(new Set(CARS.map((c) => c.brand))).sort();
export const BODY_TYPES: BodyType[] = [
  "Sedan",
  "SUV",
  "Hatchback",
  "Van",
  "Coupe",
  "Wagon",
];
export const FUEL_TYPES: FuelType[] = ["Petrol", "Hybrid", "Diesel", "EV"];
