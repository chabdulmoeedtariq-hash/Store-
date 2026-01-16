export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/connection";
import Service from "@/models/ServiceModel";

export async function POST() {
  await connectDB();
  // clear optional: await Service.deleteMany({});
  const data = [
    {
      title: "Fresh Meat & Fish Supply",
      description: "High-quality, responsibly sourced meat, poultry, and seafood delivered fresh daily.",
      badge: "Fresh Today",
      icon: "🥩",
      order: 1,
    },
    {
      title: "Bulk Orders for Restaurants & Caterers",
      description: "Reliable wholesale supply for restaurants, takeaways, and catering businesses.",
      badge: "Wholesale",
      icon: "📦",
      order: 2,
    },
    {
      title: "Home Delivery",
      description: "Convenient delivery options available for households and businesses in Ashford.",
      badge: "Local",
      icon: "🚚",
      order: 3,
    },
    {
      title: "Halal Certification",
      description: "All products are Halal-certified, ensuring trust and quality for our customers.",
      badge: "Halal",
      icon: "🕌",
      order: 4,
    },
  ];
  const created = await Service.insertMany(data);
  return NextResponse.json({ ok: true, count: created.length });
}
