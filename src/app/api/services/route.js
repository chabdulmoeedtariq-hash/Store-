export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import Service from "@/models/ServiceModel";

export async function GET() {
  try {
    await connectDB();
    const items = await Service.find({}).sort({ order: 1, createdAt: -1 });
    return NextResponse.json(items);
  } catch (e) {
    return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    // allow single OR bulk insert
    const payload = Array.isArray(body) ? body : [body];

    const created = await Service.insertMany(
      payload.map((s) => ({
        title: s.title,
        description: s.description,
        badge: s.badge || "",
        icon: s.icon || "",
        order: s.order ?? 0,
        active: s.active ?? true,
      }))
    );

    return NextResponse.json(created, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "Failed to create service" }, { status: 500 });
  }
}
