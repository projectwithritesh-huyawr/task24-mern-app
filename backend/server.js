require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (_req, res) => {
  res.send("Task 24: backend server is running successfully");
});

app.use("/api/tasks", taskRoutes);

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError || err.message?.includes("Only .jpg")) {
    return res.status(400).json({ status: "error", message: err.message });
  }
  res.status(500).json({ status: "error", message: "Internal server error" });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));