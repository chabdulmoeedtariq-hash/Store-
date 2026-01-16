import mongoose, { Schema, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },   // 👈 passwordHash ko password kar diya
    role: { type: String, enum: ["admin", "user"], default: "user" },
  },
  { timestamps: true }
);

// Avoid recompiling model on hot reload
const User = models.User || mongoose.model("User", UserSchema);
export default User;
