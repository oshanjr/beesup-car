import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ connected: false });
  }
  try {
    const [cars, applications, quotes, serviceAlerts, siteContent] =
      await Promise.all([
        prisma.car.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.application.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.quote.findMany({ orderBy: { createdAt: "desc" } }),
        prisma.serviceAlert.findMany({ orderBy: { dueDate: "asc" } }),
        prisma.siteContent.findUnique({ where: { id: "default" } }),
      ]);

    return NextResponse.json({
      connected: true,
      cars,
      applications,
      quotes,
      serviceAlerts,
      siteContent: siteContent?.data ?? null,
    });
  } catch (error) {
    console.error("GET /api/store error:", error);
    return NextResponse.json({ connected: false }, { status: 200 });
  }
}
