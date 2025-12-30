import express from "express";
import { submitScore, getUserScores, getTopScores,getGameScores} from "../controllers/score.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/submit", authenticate, submitScore);
router.get("/user", authenticate, getUserScores);
router.get("/top/:gameId", getTopScores);
router.get("/game/:gameId", getGameScores);

export default router;