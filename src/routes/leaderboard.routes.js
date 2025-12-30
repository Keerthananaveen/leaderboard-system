import express from "express";
import { globalLeaderboard, myRank, myScore,topPlayers } from "../controllers/leaderboard.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/global", globalLeaderboard);
router.get("/my-rank", authenticate, myRank);
router.get("/my-score", authenticate, myScore);
router.get("/top-players", topPlayers);

export default router;