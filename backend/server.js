
import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import { YSocketIO } from "y-socket.io/dist/server";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const httpServer = createServer(app);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve React frontend
app.use(express.static(path.join(__dirname, "public")));

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    message: "Server is healthy"
  });
});

// Socket.IO - declare only once
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Yjs initialization
const ySocketIO = new YSocketIO(io);
ySocketIO.initialize();

// Express 5 fallback route
app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

httpServer.listen(3000, () => {
  console.log("Server is running on port 3000");
});
