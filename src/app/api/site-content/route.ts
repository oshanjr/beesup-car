import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export async function PATCH(req: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: true, localOnly: true });
  }
  try {
    const data = await req.json();
    const updated = await prisma.siteContent.upsert({
      where: { id: "default" },
      update: { data },
      create: { id: "default", data },
    });
    return NextResponse.json({ ok: true, siteContent: updated.data });
  } catch (error) {
    console.error("PATCH /api/site-content error:", error);
    return NextResponse.json(
      { error: "Failed to update site content" },
      { status: 500 }
    );
  }
}
