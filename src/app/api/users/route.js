export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import User from "@/models/UserModel";

// GET → sab users laao
export async function GET() {
  try {
    await connectDB();
    const users = await User.find().select("-password"); // password field skip
    return NextResponse.json(users);
  } catch (err) {
    console.error("USERS_GET_ERROR:", err);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

// POST → naya user create karo
export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    if (!body.name || !body.email || !body.password) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // aap hash kar sakti ho, abhi plain save mat karna
    const newUser = await User.create(body);

    return NextResponse.json(newUser, { status: 201 });
  } catch (err) {
    console.error("USERS_POST_ERROR:", err);
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}
