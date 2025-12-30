import prisma from "../config/prisma.js";
import redis from "../config/redis.js";
import { updateLeaderboards } from "../services/leaderboard.service.js";

export const submitScore = async (req, res) => {
  try {
    const { gameId, score } = req.body;
    const userId = req.user.id;

    if (!gameId || typeof score !== "number") {
      return res.status(400).json({ message: "Invalid input" });
    }

    if (score < 0 || score > 10000) {
      return res.status(400).json({ message: "Cheat detected" });
    }

    const game = await prisma.game.findUnique({ where: { id: gameId } });
    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }

    await prisma.score.create({
      data: {
        userId,
        gameId,
        value: score,
      },
    });

    await updateLeaderboards(userId, gameId, score);

    await redis.publish(
      "leaderboard:update",
      JSON.stringify({ userId, gameId, score })
    );

    res.status(201).json({ message: "Score added successfully" });
  } catch (error) {
    console.error("Submit score error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUserScores = async (req, res) => {
  try {
    const userId = req.user.id;

    const scores = await prisma.score.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        game: { select: { name: true } },
      },
    });

    res.json(scores);
  } catch (error) {
    console.error("Get user scores error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getGameScores = async (req, res) => {
  try {
    const { gameId } = req.params;

    const scores = await prisma.score.findMany({
      where: { gameId },
      orderBy: { value: "desc" },
      include: {
        user: { select: { username: true } },
      },
    });

    res.json(scores);
  } catch (error) {
    console.error("Get game scores error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getTopScores = async (req, res) => {
  try {
    const { gameId } = req.params;

    const topScores = await prisma.score.findMany({
      where: { gameId },
      orderBy: { value: "desc" },
      take: 10,
      include: {
        user: { select: { username: true } },
      },
    });

    res.json(topScores);
  } catch (error) {
    console.error("Get top scores error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
