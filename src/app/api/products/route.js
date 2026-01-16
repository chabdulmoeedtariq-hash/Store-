export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import Product from "@/models/ProductModel";

// GET → list all products
export async function GET() {
  try {
    await connectDB(); // ✅ correct function
    const docs = await Product.find().sort({ createdAt: -1 });
    return NextResponse.json({ ok: true, data: docs });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: "Fetch failed", detail: e.message },
      { status: 500 }
    );
  }
}

// POST → create product
export async function POST(req) {
  try {
    await connectDB(); // ✅ correct function
    const body = await req.json();
    const doc = await Product.create(body);
    return NextResponse.json({ ok: true, data: doc }, { status: 201 });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: "Create failed", detail: e.message },
      { status: 400 }
    );
  }
}
