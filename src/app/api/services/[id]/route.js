export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import Service from "@/models/ServiceModel";

export async function DELETE(_req, { params }) {
  try {
    await connectDB();
    await Service.findByIdAndDelete(params.id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    await connectDB();
    const body = await req.json();
    const doc = await Service.findByIdAndUpdate(params.id, body, { new: true });
    return NextResponse.json(doc);
  } catch (e) {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
