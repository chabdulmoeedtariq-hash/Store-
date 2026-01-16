import { NextResponse } from "next/server";
export async function POST() {
  // Client side should remove token; keeping endpoint for symmetry
  return NextResponse.json({ message: "Logged out (client should delete token)" });
}
