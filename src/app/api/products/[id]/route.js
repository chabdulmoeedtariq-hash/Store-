export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import Product from "@/models/ProductModel";

// GET /api/products/[id]
export async function GET(_req, { params }) {
  try {
    await connectDB();
    const doc = await Product.findById(params.id);
    if (!doc) {
      return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, data: doc });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: "Fetch failed", detail: e.message },
      { status: 500 }
    );
  }
}

// PUT /api/products/[id]
export async function PUT(req, { params }) {
  try {
    await connectDB(); // ✅ fix here
    const body = await req.json();
    const doc = await Product.findByIdAndUpdate(params.id, body, { new: true });
    return NextResponse.json({ ok: true, data: doc });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: "Update failed", detail: e.message },
      { status: 500 }
    );
  }
}

// DELETE /api/products/[id]
export async function DELETE(_req, { params }) {
  try {
    await connectDB(); // ✅ fix here
    await Product.findByIdAndDelete(params.id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: "Delete failed", detail: e.message },
      { status: 500 }
    );
  }
}
