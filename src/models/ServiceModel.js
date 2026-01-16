import mongoose, { Schema, models } from "mongoose";

const ServiceSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    badge: { type: String },            // e.g. "Fresh Today" / "Wholesale" / "Local" / "Halal"
    icon: { type: String },             // optional: emoji or icon name
    order: { type: Number, default: 0 },// for sorting
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Service = models.Service || mongoose.model("Service", ServiceSchema);
export default Service;
