import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const getTasks = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    getTasks();
  }, []);

  const createTask = async () => {
    if (!title.trim()) return;
    await axios.post("http://localhost:5000/tasks", { title });
    setTitle("");
    getTasks();
  };

  const markComplete = async (id) => {
    await axios.patch(`http://localhost:5000/tasks/${id}`);
    getTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`);
    getTasks();
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Task Manager 🚀</h2>

        {/* Input */}
        <div style={styles.inputContainer}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter a task..."
            style={styles.input}
          />
          <button style={styles.addBtn} onClick={createTask}>
            Add
          </button>
        </div>

        {/* Loading */}
        {loading && <p style={styles.centerText}>Loading...</p>}

        {/* Empty */}
        {!loading && tasks.length === 0 && (
          <p style={styles.empty}>No tasks yet 👀</p>
        )}

        {/* List */}
        <ul style={styles.list}>
          {tasks.map((task) => (
            <li key={task.id} style={styles.taskItem}>
              <span
                style={{
                  ...styles.taskText,
                  textDecoration: task.completed ? "line-through" : "none",
                  color: task.completed ? "#aaa" : "#333"
                }}
              >
                {task.title}
              </span>

              <div>
                <button
                  onClick={() => markComplete(task.id)}
                  style={styles.tickBtn}
                >
                  ✔
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  style={styles.deleteBtn}
                >
                  ❌
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #eef2f3, #f9f9f9)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI"
  },
  card: {
    width: "420px",
    background: "#fff",
    padding: "25px",
    borderRadius: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    transition: "0.3s"
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "600"
  },
  inputContainer: {
    display: "flex",
    marginBottom: "15px"
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    marginRight: "10px",
    outline: "none",
    transition: "0.2s"
  },
  addBtn: {
    padding: "10px 15px",
    background: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.2s"
  },
  list: {
    listStyle: "none",
    padding: 0
  },
  taskItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "8px",
    background: "#fafafa",
    transition: "0.2s"
  },
  taskText: {
    fontSize: "15px"
  },
  tickBtn: {
    marginRight: "8px",
    background: "#e6f7ec",
    border: "none",
    borderRadius: "6px",
    padding: "6px 8px",
    cursor: "pointer"
  },
  deleteBtn: {
    background: "#fdecea",
    border: "none",
    borderRadius: "6px",
    padding: "6px 8px",
    cursor: "pointer"
  },
  centerText: {
    textAlign: "center"
  },
  empty: {
    textAlign: "center",
    color: "#888"
  }
};

export default App;