import tmdb, {
  formatMovie,
  fetchTrailer,
  CATEGORY_QUERY,
} from "../utils/tmdb.js";

// GET /api/movies
export const getMovies = async (req, res) => {
  try {
    const data = await tmdb("/movie/popular");
    res.json(data.results.map((m) => formatMovie(m)));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/movies/category/:category
export const getMoviesByCategory = async (req, res) => {
  try {
    const filter = CATEGORY_QUERY[req.params.category];
    if (!filter) return res.status(400).json({ message: "Unknown category" });

    const data = await tmdb("/discover/movie", {
      sort_by: "popularity.desc",
      ...filter,
    });
    res.json(data.results.map((m) => formatMovie(m)));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/movies/search/:query
export const searchMovies = async (req, res) => {
  try {
    const data = await tmdb("/search/movie", { query: req.params.query });
    res.json(data.results.map((m) => formatMovie(m)));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/movies/featured
export const getFeatured = async (req, res) => {
  try {
    const data = await tmdb("/trending/movie/week");
    const movie = data.results[0];
    res.json(formatMovie(movie, await fetchTrailer(movie.id)));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/movies/random
export const getRandomMovie = async (req, res) => {
  try {
    const data = await tmdb("/movie/popular");
    const movie = data.results[Math.floor(Math.random() * data.results.length)];
    res.json(formatMovie(movie));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/movies/:id
export const getMovieById = async (req, res) => {
  try {
    const movie = await tmdb(`/movie/${req.params.id}`);
    res.json(formatMovie(movie, await fetchTrailer(movie.id)));
  } catch (err) {
    res.status(404).json({ message: "Movie not found" });
  }
};
