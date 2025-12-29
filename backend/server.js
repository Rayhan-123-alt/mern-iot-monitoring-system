require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const SensorData = require("./models/SensorData");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
let dbReady = false;

// COUNTER LOG
let receivedCount = 0;
let storedCount = 0;

mongoose
  .connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
  })
  .then(() => {
    console.log("MongoDB Atlas connected");
    dbReady = true;

    server.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
});

app.post("/api/iot/data", async (req, res) => {
  if (!dbReady) {
    return res.status(503).json({
      success: false,
      message: "Database not ready",
    });
  }

  receivedCount++;
  console.log(`Data {${receivedCount}} diterima`);

  try {
    const saved = await SensorData.create(req.body);
    storedCount++;

    console.log(`Data {${storedCount}} disimpan ke MongoDB`);
    console.log(`Data {${storedCount}} dikirim ke client (socket)`);

    io.emit("iot-data", saved);
    res.status(201).json({ success: true });
  } catch (err) {
    console.error("Save error:", err.message);
    res.status(500).json({ success: false });
  }
});

app.get("/api/iot/data", async (req, res) => {
  if (!dbReady) {
    return res.status(503).json([]);
  }

  const data = await SensorData.find()
    .sort({ createdAt: -1 })
    .limit(20);

  res.json(data);
});
