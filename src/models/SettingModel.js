import mongoose, { Schema, models } from "mongoose";

const OpeningHourSchema = new Schema(
  { day: String, open: String, close: String, closed: { type: Boolean, default: false } },
  { _id: false }
);

const SettingSchema = new Schema(
  {
    shopName: String,
    companyName: String,
    regNumber: String,
    address: String,
    phone: String,
    whatsapp: String,
    email: String,
    mapEmbedUrl: String,           // Google Maps iframe URL
    openingHours: [OpeningHourSchema],
    heroBanners: [String],         // image URLs for homepage
  },
  { timestamps: true }
);

const Setting = models.Setting || mongoose.model("Setting", SettingSchema);
export default Setting;
