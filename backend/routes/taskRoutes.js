const express = require("express");
const Task = require("../models/Task");
const upload = require("../middleware/upload");

const router = express.Router();

router.get("/", async (_req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
});

router.post("/", upload.single("image"), async (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ status: "error", message: "Title is required" });
  }

  const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";
  const task = await Task.create({ title: title.trim(), imageUrl });
  res.status(201).json(task);
});

router.patch("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ status: "error", message: "Task not found" });

  task.completed = typeof req.body.completed === "boolean" ? req.body.completed : !task.completed;
  await task.save();
  res.json(task);
});

router.delete("/:id", async (req, res) => {
  const deleted = await Task.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ status: "error", message: "Task not found" });
  res.json({ status: "success", message: "Task deleted" });
});

module.exports = router;