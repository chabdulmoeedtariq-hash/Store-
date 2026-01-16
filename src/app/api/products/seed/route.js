export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import Product from "@/models/ProductModel";

const sampleProducts = [
  {
    name: "Beef Boneless",
    category: "Meat",
    price: 1599,
    unit: "kg",
    badge: "Fresh",
    image: "/images/beef.png",
    description: "Fresh boneless beef, ideal for curries and steaks",
  },
  {
    name: "Salmon Fillet",
    category: "Fish",
    price: 2299,
    unit: "kg",
    badge: "Popular",
    image: "/images/salmon.png",
    description: "Premium Atlantic salmon fillets",
  },
  {
    name: "Chicken Breast",
    category: "Poultry",
    price: 999,
    unit: "kg",
    badge: "Best Seller",
    image: "/images/chicken.png",
    description: "Lean and tender chicken breast",
  },
];

export async function POST() {
  try {
     await connectDB();

    // clear old products first (optional)
    await Product.deleteMany({});

    const inserted = await Product.insertMany(sampleProducts);

    return NextResponse.json({ ok: true, count: inserted.length });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: "Seed failed", detail: e.message },
      { status: 500 }
    );
  }
}
