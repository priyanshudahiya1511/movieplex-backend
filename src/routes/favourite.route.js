import express from "express";
import {
  getFavorites,
  toggleFavorite,
  removeFavorite,
} from "../controllers/favorite.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, getFavorites);
router.post("/:movieId", protect, toggleFavorite);
router.delete("/:movieId", protect, removeFavorite);

export default router;
