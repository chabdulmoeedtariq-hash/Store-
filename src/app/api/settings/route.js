import { NextResponse } from "next/server";
import { connectToDB } from "@/lib/db/connection";
import Setting from "@/models/SettingModel";

// GET → get current settings
export async function GET() {
  await connectToDB();
  const settings = await Setting.findOne().lean();
  return NextResponse.json(settings || {});
}

// POST → create or update settings (admin only)
export async function POST(req) {
  await connectToDB();
  const body = await req.json();

  // if one settings doc already exists → update, otherwise create
  let settings = await Setting.findOne();
  if (settings) {
    await Setting.updateOne({ _id: settings._id }, { $set: body });
    settings = await Setting.findById(settings._id).lean();
  } else {
    settings = await Setting.create(body);
  }

  return NextResponse.json(settings, { status: 201 });
}
