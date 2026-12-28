import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET() {
  try { const data = await db.product.findMany({ where: { status: "ACTIVE" }, include: { category: true, variants: true }, orderBy: { createdAt: "desc" } }); return NextResponse.json(data); }
  catch { return NextResponse.json({ error: "Database is not configured. See README." }, { status: 503 }); }
}
