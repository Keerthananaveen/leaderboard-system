import redis from "../config/redis.js";

export const globalLeaderboard = async (req, res) => {
  try {
    const data = await redis.zRange(
      "leaderboard:global",
      0,
      9,
      { REV: true, WITHSCORES: true }
    );
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const myRank = async (req, res) => {
  try {
    const rank = await redis.zRevRank(
      "leaderboard:global",
      req.user.id
    );

    res.json({
      rank: rank !== null ? rank + 1 : null,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const myScore = async (req, res) => {
  try {
    const score = await redis.zScore(
      "leaderboard:global",
      req.user.id
    );

    res.json({
      score: score !== null ? Number(score) : 0,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const topPlayers = async (req, res) => {
  try {
    const data = await redis.zRange(
      "leaderboard:global",
      0,
      9,
      { REV: true, WITHSCORES: true }
    );
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
