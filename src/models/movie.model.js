import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    year: { type: Number, required: true },
    rating: { type: Number, required: true },
    category: { type: String, required: true },
    poster: { type: String, required: true },
    trailer: { type: String, required: true },
    description: { type: String, required: true },
    platforms: [String],
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model("Movie", movieSchema);
