import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/admin.middleware.js";

import {
  createGame,
  getGames,
  deleteGame,
} from "../controllers/game.controller.js";

const router = express.Router();
router.get("/", getGames);
router.post("/", authenticate, adminOnly, createGame);
router.delete("/:gameId", authenticate, adminOnly, deleteGame);

export default router;
