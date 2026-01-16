import mongoose, { Schema, models } from "mongoose";

const ContactMessageSchema = new Schema(
  {
    name: String,
    email: String,
    phone: String,
    subject: String,
    message: { type: String, required: true },
    source: { type: String, enum: ["contact_form", "product_inquiry"], default: "contact_form" },
    product: { type: Schema.Types.ObjectId, ref: "Product" }, // optional link
    status: { type: String, enum: ["new", "seen", "replied"], default: "new" },
  },
  { timestamps: true }
);

const ContactMessage =
  models.ContactMessage || mongoose.model("ContactMessage", ContactMessageSchema);
export default ContactMessage;
