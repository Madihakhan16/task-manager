const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

// Test route
app.get("/", (req, res) => {
  res.send("API is running");
});


// ======================
// CREATE TASK (MYSQL)
// ======================
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  console.log("Saving to DB:", title);

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }

  const sql = "INSERT INTO tasks (title) VALUES (?)";

  db.query(sql, [title], (err, result) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json(err);
    }

    res.status(201).json({
      id: result.insertId,
      title,
      completed: false
    });
  });
});


// ======================
// GET TASKS (MYSQL)
// ======================
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, results) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json(err);
    }

    res.json(results);
  });
});


// ======================
// MARK COMPLETE
// ======================
app.patch("/tasks/:id", (req, res) => {
  const sql = "UPDATE tasks SET completed = true WHERE id = ?";

  db.query(sql, [req.params.id], (err) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json(err);
    }

    res.json({ message: "Task completed" });
  });
});


// ======================
// DELETE TASK
// ======================
app.delete("/tasks/:id", (req, res) => {
  const sql = "DELETE FROM tasks WHERE id = ?";

  db.query(sql, [req.params.id], (err) => {
    if (err) {
      console.error("DB ERROR:", err);
      return res.status(500).json(err);
    }

    res.json({ message: "Task deleted" });
  });
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});