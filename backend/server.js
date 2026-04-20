import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import router from "./router.js";
import http from "http";
import { Server } from "socket.io";

dotenv.config();

const app = express();

// 🔐 EXPRESS CORS (IMPORTANT)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

const server = http.createServer(app);

// 🔌 SOCKET.IO CORS (CRITICAL FIX)
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true, // 🔥 THIS WAS MISSING
  },
});

// make io available to controllers
app.set("io", io);

io.on("connection", (socket) => {
  console.log("🔌 Socket connected:", socket.id);

  socket.on("join", (id) => {
    socket.join(id);
    console.log("👤 Joined room:", id);
  });

  socket.on("disconnect", () => {
    console.log("❌ Socket disconnected:", socket.id);
  });
});

app.use("/api", router);

// DB
mongoose
  .connect(process.env.MONGOURL)
  .then(() => {
    console.log("MongoDB connected");
    server.listen(process.env.PORT, () => {
      console.log(`Server running at http://localhost:${process.env.PORT}`);
    });
  })
  .catch(console.error);
