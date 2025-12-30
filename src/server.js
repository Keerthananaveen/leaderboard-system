import app from "./app.js";
import { createServer } from "http";
import { Server } from "socket.io";
import redis from "./config/redis.js";

const PORT = process.env.PORT || 3000;
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const subscriber = redis.duplicate();
await subscriber.connect();

subscriber.subscribe("leaderboard:update", (message) => {
  const data = JSON.parse(message);
  io.emit("leaderboard:update", data);
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  
  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});