export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import ContactMessage from "@/models/ContactMessageModel";

// GET /api/contact  → list (newest first)
export async function GET() {
  try {
    await connectDB();
    const list = await ContactMessage.find().sort({ createdAt: -1 });
    return NextResponse.json({ ok: true, data: list });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: "Fetch failed", detail: e.message },
      { status: 500 }
    );
  }
}

// POST /api/contact  → create new message
export async function POST(req) {
  try {
    await connectDB();
    const { name, email, phone, message } = await req.json();

    if (!name?.trim() || !message?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Validation", detail: "Name and message are required." },
        { status: 400 }
      );
    }

    const saved = await ContactMessage.create({
      name: name.trim(),
      email: email?.trim(),
      phone: phone?.trim(),
      message: message.trim(),
    });

    return NextResponse.json({ ok: true, data: saved }, { status: 201 });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: "Create failed", detail: e.message },
      { status: 400 }
    );
  }
}
