// middleware.js (root)
import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

// Edge-friendly JWT verify
async function verifyJWT(token, secret) {
  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secret)
    );
    return payload; // { sub, email, role, ... }
  } catch {
    return null;
  }
}

export async function middleware(req) {
  const { pathname, search } = req.nextUrl;

  // Protect only /admin routes
  if (pathname.startsWith("/admin")) {
    const token =
      req.cookies.get("token")?.value ||
      req.cookies.get("auth")?.value ||
      req.cookies.get("admin_token")?.value ||
      null;

    // Not logged in → send to login with return url
    if (!token) {
      const url = new URL("/auth/login", req.url);
      url.searchParams.set("next", pathname + (search || ""));
      return NextResponse.redirect(url);
    }

    const secret = process.env.JWT_SECRET || "";
    const payload = await verifyJWT(token, secret);

    // Invalid/expired token → login
    if (!payload) {
      const url = new URL("/auth/login", req.url);
      url.searchParams.set("next", pathname + (search || ""));
      return NextResponse.redirect(url);
    }

    // Not an admin → block
    if (payload.role !== "admin") {
      const url = new URL("/", req.url);
      url.searchParams.set("unauthorized", "1");
      return NextResponse.redirect(url);
    }
  }

  // otherwise continue
  return NextResponse.next();
}

// Apply to /admin/*
export const config = {
  matcher: ["/admin/:path*"],
};
