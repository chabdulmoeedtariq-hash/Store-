import mongoose, { Schema, models } from "mongoose";

const CategorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true, index: true },
    icon: { type: String }, // optional icon URL or class
    order: { type: Number, default: 0 }, // for sorting tabs
  },
  { timestamps: true }
);

const Category =
  models.Category || mongoose.model("Category", CategorySchema);
export default Category;
