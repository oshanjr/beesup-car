import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export async function POST(req: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: true, localOnly: true });
  }
  try {
    const body = await req.json();
    const car = await prisma.car.create({
      data: {
        slug: body.slug,
        title: body.title,
        brand: body.brand,
        model: body.model,
        year: Number(body.year),
        bodyType: body.bodyType,
        condition: body.condition,
        category: body.category,
        availability: body.availability ?? "Available",
        rideshareApproved: Boolean(body.rideshareApproved),
        transmission: body.transmission,
        drivetrain: body.drivetrain,
        fuelType: body.fuelType,
        odometerKm: Number(body.odometerKm),
        location: body.location,
        priceAud: Number(body.priceAud),
        originalPriceAud: body.originalPriceAud ?? null,
        weeklyRentToOwnAud: Number(body.weeklyRentToOwnAud),
        weeklyRentalAud: Number(body.weeklyRentalAud),
        depositAud: Number(body.depositAud),
        featured: Boolean(body.featured),
        image: body.image,
        gallery: body.gallery ?? [],
        features: body.features ?? [],
        inspectionCert: body.inspectionCert,
        summary: body.summary,
        highlights: body.highlights ?? [],
      },
    });
    return NextResponse.json({ ok: true, car });
  } catch (error) {
    console.error("POST /api/cars error:", error);
    return NextResponse.json({ error: "Failed to create car" }, { status: 500 });
  }
}
