import prisma from "../config/prisma.js";

export const createGame = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Game name is required" });
    }

    const game = await prisma.game.create({
      data: { name },
    });

    res.status(201).json(game);
  } catch (error) {
 
    if (error.code === "P2002") {
      return res.status(409).json({
        message: "Game already exists",
      });
    }

    console.error("Create game error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


export const getGames = async (req, res) => {
  try {
    const games = await prisma.game.findMany({
      orderBy: { name: "asc" },
    });
    res.json(games);
  } catch (error) {
    console.error("Get games error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteGame = async (req, res) => {
  try {
    const { gameId } = req.params;

    await prisma.game.delete({
      where: { id: gameId },
    });

    res.json({ message: "Game deleted successfully" });
  } catch (error) {
    console.error("Delete game error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
