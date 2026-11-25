export const SITE_INFO = {
  name: "Beesup",
  legalName: "Beesup Pty Ltd",
  domain: "beesup.com.au",
  tagline: "Drive Today, Own Tomorrow with Beesup",
  description:
    "Trusted car sales, rentals, and flexible rent-to-own services in Melbourne, Victoria. Quality inspected vehicles across Dandenong and Wyndham Vale.",
  director: "Gorakanage Sachin Ushera Silva",
  directorRole: "Director & Public Officer",
  email: "info@beesup.com.au",
  phones: {
    primary: "+61 421 306 991",
    primaryHref: "tel:+61421306991",
    secondary: "+61 402 461 690",
    secondaryHref: "tel:+61402461690",
  },
  locations: [
    {
      name: "Dandenong Hub",
      badge: "Head Office",
      address: "2 Goldlang Street, Dandenong VIC 3175",
      suburb: "Dandenong, Melbourne",
      phone: "+61 421 306 991",
      hours: "Mon–Fri: 9:00 AM – 6:00 PM | Sat: 9:00 AM – 4:00 PM",
    },
    {
      name: "Wyndham Vale Hub",
      badge: "West Melbourne",
      address: "62 Fitzrovia Drive, Wyndham Vale VIC 3024",
      suburb: "Wyndham Vale, Melbourne",
      phone: "+61 402 461 690",
      hours: "Mon–Fri: 9:00 AM – 6:00 PM | Sat: 9:00 AM – 4:00 PM",
    },
  ],
  stats: [
    { value: "20+", label: "Vehicles Available" },
    { value: "20+", label: "Happy Customers" },
    { value: "24/7", label: "Roadside & Support" },
    { value: "50+", label: "Car Models & Makes" },
  ],
  steps: [
    {
      step: "01",
      title: "Choose Your Vehicle",
      description:
        "Browse our wide range of inspected cars across Melbourne to find the perfect fit for your needs and budget.",
    },
    {
      step: "02",
      title: "Select Your Plan",
      description:
        "Pick from flexible rental, outright purchase, or rent-to-own options designed to suit Australian drivers.",
    },
    {
      step: "03",
      title: "Drive Away Today",
      description:
        "Complete your VicRoads & Beesup paperwork quickly and hit the road with confidence and peace of mind.",
    },
  ],
  testimonials: [
    {
      name: "Jessica M",
      location: "Melbourne, VIC",
      rating: 5,
      plan: "Rent-to-Own",
      quote:
        "Beesup made buying my first car so easy and affordable! The rent-to-own option really helped me get on the road without breaking the bank. Highly recommend!",
    },
    {
      name: "Liam R",
      location: "Dandenong, VIC",
      rating: 5,
      plan: "SUV Purchase",
      quote:
        "Excellent service from start to finish. The team was friendly and transparent, and I found the perfect SUV for my family at a great price. Will definitely buy again!",
    },
    {
      name: "Emily T",
      location: "Wyndham Vale, VIC",
      rating: 5,
      plan: "Flexible Rental",
      quote:
        "I needed a reliable car to rent for a few months, and Beesup delivered beyond my expectations. The process was quick, and the vehicle was in great condition.",
    },
  ],
  heroSlides: [
    {
      eyebrow: "Looking for a car in Melbourne? We’ve got you covered",
      headline: "Drive Today, Own Tomorrow with Beesup",
      subtext:
        "Trusted car sales, flexible rentals, and rent-to-own vehicles across Dandenong & Wyndham Vale, Victoria.",
    },
    {
      eyebrow: "100-Point Inspected • VicRoads Ready • Transparent Pricing",
      headline: "Find Your Perfect Car with Beesup",
      subtext:
        "From fuel-saving student hatchbacks and hybrids to rugged 4WD SUVs and commercial vans.",
    },
    {
      eyebrow: "No Bank Hassles • Flexible Weekly Payments",
      headline: "Rent Now, Own It Later – Only at Beesup",
      subtext:
        "Get behind the wheel today with low upfront deposits and a clear path to full ownership.",
    },
  ],
} as const;
