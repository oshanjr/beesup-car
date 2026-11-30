import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: true, localOnly: true });
  }
  try {
    const { id } = await params;
    const { status } = await req.json();
    const alert = await prisma.serviceAlert.update({
      where: { id },
      data: { status },
    });
    return NextResponse.json({ ok: true, alert });
  } catch (error) {
    console.error("PATCH /api/service-alerts/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update alert" },
      { status: 500 }
    );
  }
}
