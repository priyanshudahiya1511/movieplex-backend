import User from "../models/user.model.js";
import tmdb, { formatMovie } from "../utils/tmdb.js";

// GET /api/favorites  → saved TMDB ids, fetched back as full movies
export const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const movies = await Promise.all(
      user.favorites.map(async (id) => formatMovie(await tmdb(`/movie/${id}`))),
    );

    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/favorites/:movieId  → adds if missing, removes if already there
export const toggleFavorite = async (req, res) => {
  try {
    const movieId = Number(req.params.movieId);
    const user = await User.findById(req.user._id);

    const exists = user.favorites.includes(movieId);

    if (exists) {
      user.favorites = user.favorites.filter((id) => id !== movieId);
    } else {
      user.favorites.push(movieId);
    }

    await user.save();

    res.json({ favorite: !exists, favorites: user.favorites });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/favorites/:movieId
export const removeFavorite = async (req, res) => {
  try {
    const movieId = Number(req.params.movieId);
    const user = await User.findById(req.user._id);

    user.favorites = user.favorites.filter((id) => id !== movieId);
    await user.save();

    res.json(user.favorites);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
