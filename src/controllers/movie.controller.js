import Movie from "../models/movie.model.js";

// GET /api/movies
export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ rating: -1 });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/movies/category/:category
export const getMoviesByCategory = async (req, res) => {
  try {
    const movies = await Movie.find({ category: req.params.category }).sort({
      rating: -1,
    });
    res.json(movies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/movies/featured
export const getFeatured = async (req, res) => {
  try {
    const movie = await Movie.findOne({ featured: true });
    if (!movie) return res.status(404).json({ message: "No featured movie" });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/movies/random  → for the "Recommended for you" section
export const getRandomMovie = async (req, res) => {
  try {
    const [movie] = await Movie.aggregate([{ $sample: { size: 1 } }]);
    if (!movie) return res.status(404).json({ message: "No movies found" });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/movies/:id
export const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });
    res.json(movie);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
