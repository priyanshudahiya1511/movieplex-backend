import express from "express";
import {
  getFavorites,
  toggleFavorite,
  removeFavorite,
} from "../controllers/favourite.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", protect, getFavorites);
router.post("/:movieId", protect, toggleFavorite);
router.delete("/:movieId", protect, removeFavorite);

export default router;
