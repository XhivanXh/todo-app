const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];

// GET tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// ADD task
app.post("/tasks", (req, res) => {
  tasks.push(req.body.task);
  res.send("Task added");
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  tasks.splice(req.params.id, 1);
  res.send("Task deleted");
});

// START SERVER
app.listen(3000, () => {
  console.log("Server running on port 3000");
});