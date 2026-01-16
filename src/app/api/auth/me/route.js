export const runtime = "nodejs";

import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/db/connection";
import User from "@/models/UserModel";

// Fallback (Authorization header / raw Cookie header)
function tokenFromHeaders(req) {
  const auth = req.headers.get("authorization") || req.headers.get("Authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ")) return auth.slice(7).trim();
  const cookie = req.headers.get("cookie") || "";
  const m = cookie.match(/(?:^|;\s*)(token|auth|admin_token)=([^;]+)/i);
  return m ? decodeURIComponent(m[2]) : null;
}

export async function GET(req) {
  try {
    // ✅ Take token from request cookies first
    const token =
      req.cookies.get("token")?.value ||
      req.cookies.get("auth")?.value ||
      req.cookies.get("admin_token")?.value ||
      tokenFromHeaders(req);

    if (!token) return NextResponse.json({ ok: false, error: "Missing token" }, { status: 401 });
    if (!process.env.JWT_SECRET) return NextResponse.json({ ok: false, error: "JWT_SECRET missing" }, { status: 500 });

    let payload;
    try {
      payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch (e) {
      return NextResponse.json({ ok: false, error: e.message || "Invalid token" }, { status: 403 });
    }

    await connectDB();
    const user = await User.findById(payload.id || payload.sub).select("name email role");
    if (!user) return NextResponse.json({ ok: false, error: "User not found" }, { status: 404 });

    return NextResponse.json({
      ok: true,
      user: { id: String(user._id), name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("ME_ROUTE_ERROR:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
