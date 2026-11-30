import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export async function POST(req: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: true, localOnly: true });
  }
  try {
    const body = await req.json();
    const application = await prisma.application.create({
      data: {
        id: body.id,
        createdAt: body.createdAt,
        carSlug: body.carSlug,
        carTitle: body.carTitle,
        plan: body.plan,
        termMonths: body.termMonths,
        depositAud: body.depositAud,
        hub: body.hub,
        rideshareUse: body.rideshareUse,
        fullName: body.fullName,
        email: body.email,
        mobile: body.mobile,
        suburb: body.suburb,
        licenceNumber: body.licenceNumber ?? "",
        visaStatus: body.visaStatus,
        employmentType: body.employmentType,
        weeklyIncome: body.weeklyIncome,
        docsCount: Number(body.docsCount ?? 0),
        status: body.status ?? "Pending Review",
      },
    });
    return NextResponse.json({ ok: true, application });
  } catch (error) {
    console.error("POST /api/applications error:", error);
    return NextResponse.json(
      { error: "Failed to create application" },
      { status: 500 }
    );
  }
}
