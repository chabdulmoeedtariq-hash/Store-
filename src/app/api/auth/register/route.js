export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import User from "@/models/UserModel";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    // Step 0: DB connect
    try {
      await connectDB();
    } catch (e) {
      return NextResponse.json({ step: "db", error: e.message }, { status: 500 });
    }

    // Step 1: parse body
    let body;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ step: "json", error: "Invalid JSON body" }, { status: 400 });
    }

    const { name, email, password } = body || {};
    if (!name || !email || !password) {
      return NextResponse.json(
        { step: "validate", error: "name, email, password are required" },
        { status: 400 }
      );
    }

    // Step 2: duplicate email?
    const exists = await User.findOne({ email });
    if (exists) {
      return NextResponse.json({ step: "exists", error: "Email already in use" }, { status: 409 });
    }

    // Step 3: hash + create
    let hash;
    try {
      hash = await bcrypt.hash(password, 10);
    } catch (e) {
      return NextResponse.json({ step: "bcrypt", error: e.message }, { status: 500 });
    }

    const doc = await User.create({ name, email, password: hash });
    return NextResponse.json(
      { step: "success", user: { id: doc._id, name: doc.name, email: doc.email } },
      { status: 201 }
    );
  } catch (e) {
    console.error("REGISTER_ROUTE_ERROR:", e);
    return NextResponse.json(
      { step: "catchAll", error: e?.message || "Unknown error" },
      { status: 500 }
    );
  }
}
