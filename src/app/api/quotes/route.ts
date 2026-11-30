import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export async function POST(req: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: true, localOnly: true });
  }
  try {
    const body = await req.json();
    const quote = await prisma.quote.create({
      data: {
        id: body.id,
        createdAt: body.createdAt,
        type: body.type,
        name: body.name,
        phone: body.phone,
        email: body.email,
        hub: body.hub,
        plan: body.plan,
        carTitle: body.carTitle,
        notes: body.notes ?? "",
        status: body.status ?? "New",
      },
    });
    return NextResponse.json({ ok: true, quote });
  } catch (error) {
    console.error("POST /api/quotes error:", error);
    return NextResponse.json(
      { error: "Failed to create quote" },
      { status: 500 }
    );
  }
}
