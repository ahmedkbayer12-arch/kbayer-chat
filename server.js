const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

let messages = [];

io.on("connection", (socket) => {
  console.log("✅ connected:", socket.id);

  socket.on("join", (room) => {
    socket.join(room);
    const roomMsgs = messages.filter(m => m.room === room);
    socket.emit("history", roomMsgs);
  });

  socket.on("message", (msg) => {
    msg.ts = Date.now();
    messages.push(msg);
    io.to(msg.room).emit("message", msg);
  });

  socket.on("disconnect", () => {
    console.log("❌ disconnect", socket.id);
  });
});

app.use(express.static("public"));

server.listen(3000, () => console.log("🚀 Server on http://localhost:3000"));
