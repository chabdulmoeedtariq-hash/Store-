export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import User from "@/models/UserModel";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  await connectDB();

  const { email, password } = await req.json();
  if (!email || !password) {
    return NextResponse.json({ ok: false, error: "Email and password required" }, { status: 400 });
  }

  const user = await User.findOne({ email }).select("+password +passwordHash +role +name +email");
  if (!user) return NextResponse.json({ ok: false, error: "User not found" }, { status: 404 });

  const hash = user.passwordHash || user.password;
  if (!hash) return NextResponse.json({ ok: false, error: "User has no password set" }, { status: 400 });

  const ok = await bcrypt.compare(password, hash);
  if (!ok) return NextResponse.json({ ok: false, error: "Invalid password" }, { status: 401 });

  const secret = process.env.JWT_SECRET;
  if (!secret) return NextResponse.json({ ok: false, error: "JWT_SECRET missing" }, { status: 500 });

  const token = jwt.sign(
    { id: String(user._id), email: user.email, role: user.role || "user" },
    secret,
    { expiresIn: "1d" }
  );

  const res = NextResponse.json({
    ok: true,
    user: { id: String(user._id), name: user.name, email: user.email, role: user.role || "user" },
  });

  const cookieOpts = {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  };

  res.cookies.set("token", token, cookieOpts); // ← primary
  res.cookies.set("auth", token, cookieOpts);  // ← compatibility

  return res;
}
