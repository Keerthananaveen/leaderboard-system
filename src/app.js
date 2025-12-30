import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import scoreRoutes from "./routes/score.routes.js";
import leaderboardRoutes from "./routes/leaderboard.routes.js";
import gameRoutes from "./routes/game.routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/scores", scoreRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/games", gameRoutes);

export default app;
