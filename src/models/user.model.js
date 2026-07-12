import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    favorites: [{ type: String }],
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
