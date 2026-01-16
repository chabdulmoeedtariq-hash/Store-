export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import ContactMessage from "@/models/ContactMessageModel";

// DELETE /api/contact/[id]
export async function DELETE(_req, { params }) {
  try {
    await connectDB();
    await ContactMessage.findByIdAndDelete(params.id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: "Delete failed", detail: e.message },
      { status: 500 }
    );
  }
}
