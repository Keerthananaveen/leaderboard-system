import redis from "../config/redis.js";

export const updateLeaderboards = async (userId, gameId, score) => {
  const now = new Date();

  const dayKey = `leaderboard:daily:${now.toISOString().split("T")[0]}`;
  const weekKey = `leaderboard:weekly:${getWeekNumber(now)}`;
  const monthKey = `leaderboard:monthly:${now.getFullYear()}-${now.getMonth() + 1}`;

  await Promise.all([
    redis.zIncrBy("leaderboard:global", score, userId),
    redis.zIncrBy(`leaderboard:game:${gameId}`, score, userId),
    redis.zIncrBy(dayKey, score, userId),
    redis.zIncrBy(weekKey, score, userId),
    redis.zIncrBy(monthKey, score, userId),
  ]);
};

export const getTopPlayers = async (key, limit = 10) => {
  const data = await redis.zrevrange(key, 0, limit - 1, {
    WITHSCORES: true,
  });

  return formatLeaderboard(data);
};

export const getUserRank = async (key, userId) => {
  const rank = await redis.zrevrank(key, userId);
  return rank !== null ? rank + 1 : null;
};

const formatLeaderboard = (data) => {
  const formatted = [];
  for (let i = 0; i < data.length; i += 2) {
    formatted.push({
      userId: data[i],
      score: Number(data[i + 1]),
      rank: i / 2 + 1,
    });
  }
  return formatted;
};

const getWeekNumber = (date) => {
  const firstDay = new Date(date.getFullYear(), 0, 1);
  const diff =
    (date - firstDay) / 86400000 +
    firstDay.getDay() +
    1;
  return Math.ceil(diff / 7);
};
