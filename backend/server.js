// backend/server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

// ✅ Middleware
app.use(express.json());
app.use(cors());

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err.message));

// ✅ API Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/gigs", require("./routes/gigRoutes"));
app.use("/api/chat", require("./routes/chatRoutes"));
app.use("/api/applications", require("./routes/applicationRoutes")); // 🆕 added route

// ✅ Serve static frontend files
const frontendPath = path.join(__dirname, "../frontend");
app.use(express.static(frontendPath));

// ✅ Route handler for all frontend pages
app.get("/:page?", (req, res) => {
  let page = req.params.page || "index";

  // Fix double .html.html issue
  if (page.endsWith(".html")) {
    page = page.replace(".html", "");
  }

  const filePath = path.join(frontendPath, "pages", `${page}.html`);
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error(`❌ Page not found: ${filePath}`);
      res.status(404).send("Page not found");
    }
  });
});

// ✅ Socket.IO Setup (Real-Time Chat + Notifications)
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  // ✅ Join chat room
  socket.on("joinRoom", (roomId) => {
    socket.join(roomId);
    console.log(`👥 Joined room: ${roomId}`);
  });

  // ✅ Handle chat messages
  socket.on("sendMessage", (data) => {
    io.to(data.room).emit("receiveMessage", data);
  });

  // ✅ Notify clients when freelancers apply
  socket.on("notifyClient", ({ clientId, message }) => {
    io.emit(`notify_${clientId}`, { message }); // Emit to client’s channel
    console.log(`📩 Notification sent to client ${clientId}: ${message}`);
  });

  // ✅ Disconnect
  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
