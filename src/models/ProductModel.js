import mongoose, { Schema, models } from "mongoose";

const ProductSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, unique: true, index: true },
    category: {
      type: String,
      enum: ["Meat", "Fish", "Poultry", "Special Cuts"],
      required: true,
    },
    price: { type: Number },
    unit: { type: String, default: "kg" },
    badge: { type: String },
    image: { type: String }, // 🔄 form field ke saath match kiya
    description: { type: String },
    isAvailable: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// slug auto-generate from name if missing
ProductSchema.pre("save", function (next) {
  if (this.isModified("name") && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  }
  next();
});

const Product = models.Product || mongoose.model("Product", ProductSchema);
export default Product;
