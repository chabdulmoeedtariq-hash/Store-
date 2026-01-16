import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/db/connection";
import Category from "@/models/CategoryModel";

// GET → list all categories (for Products page tabs)
export async function GET() {
  await connectToDB();
  const cats = await Category.find().sort({ order: 1 }).lean();
  return NextResponse.json(cats);
}

// POST → create category (for admin use later)
export async function POST(req) {
  await connectToDB();
  const body = await req.json();

  if (!body.name || !body.slug) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const created = await Category.create({
    name: body.name,
    slug: body.slug.toLowerCase(),
    icon: body.icon,
    order: body.order || 0,
  });

  return NextResponse.json(created, { status: 201 });
}
