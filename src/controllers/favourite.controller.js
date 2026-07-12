import User from "../models/user.model.js";

// GET /api/favorites
export const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("favorites");
    res.json(user.favorites);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/favorites/:movieId  → adds if missing, removes if already there
export const toggleFavorite = async (req, res) => {
  try {
    const { movieId } = req.params;
    const user = await User.findById(req.user._id);

    const exists = user.favorites.some((id) => id.toString() === movieId);

    if (exists) {
      user.favorites = user.favorites.filter((id) => id.toString() !== movieId);
    } else {
      user.favorites.push(movieId);
    }

    await user.save();
    await user.populate("favorites");

    res.json({ favorite: !exists, favorites: user.favorites });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/favorites/:movieId
export const removeFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.favorites = user.favorites.filter(
      (id) => id.toString() !== req.params.movieId,
    );
    await user.save();
    await user.populate("favorites");

    res.json(user.favorites);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
