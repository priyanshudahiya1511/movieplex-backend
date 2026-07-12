import express from "express";
import {
  getMovies,
  getMoviesByCategory,
  searchMovies,
  getFeatured,
  getRandomMovie,
  getMovieById,
} from "../controllers/movie.controller.js";

const router = express.Router();

// keep these above "/:id", otherwise Express reads them as an id
router.get("/featured", getFeatured);
router.get("/random", getRandomMovie);
router.get("/category/:category", getMoviesByCategory);
router.get("/search/:query", searchMovies);

router.get("/", getMovies);
router.get("/:id", getMovieById);

export default router;
