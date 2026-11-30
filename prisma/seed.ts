import { PrismaClient } from "@prisma/client";
import { CARS } from "../src/data/cars";
import { SITE_INFO } from "../src/data/site";
import { hashPassword } from "../src/lib/auth";

const prisma = new PrismaClient();

async function main() {
  for (const car of CARS) {
    await prisma.car.upsert({
      where: { slug: car.slug },
      update: {},
      create: {
        slug: car.slug,
        title: car.title,
        brand: car.brand,
        model: car.model,
        year: car.year,
        bodyType: car.bodyType,
        condition: car.condition,
        category: car.category,
        availability: car.availability,
        rideshareApproved: car.rideshareApproved,
        transmission: car.transmission,
        drivetrain: car.drivetrain,
        fuelType: car.fuelType,
        odometerKm: car.odometerKm,
        location: car.location,
        priceAud: car.priceAud,
        originalPriceAud: car.originalPriceAud ?? null,
        weeklyRentToOwnAud: car.weeklyRentToOwnAud,
        weeklyRentalAud: car.weeklyRentalAud,
        depositAud: car.depositAud,
        featured: car.featured,
        image: car.image,
        gallery: car.gallery,
        features: car.features,
        inspectionCert: car.inspectionCert,
        summary: car.summary,
        highlights: car.highlights,
      },
    });
  }

  await prisma.siteContent.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      data: {
        tagline: SITE_INFO.tagline,
        description: SITE_INFO.description,
        email: SITE_INFO.email,
        primaryPhone: SITE_INFO.phones.primary,
        secondaryPhone: SITE_INFO.phones.secondary,
        dandenongAddress: SITE_INFO.locations[0].address,
        wyndhamAddress: SITE_INFO.locations[1].address,
        director: SITE_INFO.director,
        stats: SITE_INFO.stats,
        heroSlides: SITE_INFO.heroSlides,
        testimonials: SITE_INFO.testimonials,
      },
    },
  });

  // Remove any legacy demo alerts if present
  await prisma.serviceAlert.deleteMany({
    where: { id: { in: ["SRV-101", "SRV-102", "SRV-103"] } },
  });

  await prisma.adminUser.upsert({
    where: { email: "beesupptyltd@gmail.com" },
    update: {
      passwordHash: hashPassword("Be#sup.au@2026"),
      name: "Beesup Admin",
      role: "ADMIN",
    },
    create: {
      email: "beesupptyltd@gmail.com",
      name: "Beesup Admin",
      passwordHash: hashPassword("Be#sup.au@2026"),
      role: "ADMIN",
    },
  });

  console.log("Seeded Beesup Australia database.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
