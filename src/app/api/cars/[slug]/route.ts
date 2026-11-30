import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: true, localOnly: true });
  }
  try {
    const { slug } = await params;
    const patch = await req.json();
    const car = await prisma.car.update({
      where: { slug },
      data: patch,
    });
    return NextResponse.json({ ok: true, car });
  } catch (error) {
    console.error("PATCH /api/cars/[slug] error:", error);
    return NextResponse.json({ error: "Failed to update car" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: true, localOnly: true });
  }
  try {
    const { slug } = await params;
    await prisma.car.delete({ where: { slug } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/cars/[slug] error:", error);
    return NextResponse.json({ error: "Failed to delete car" }, { status: 500 });
  }
}
