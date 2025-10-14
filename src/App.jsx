import { useState, useEffect, useRef } from "react";

function App() {
  
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      const updated = todos.map((t, i) => (i === editIndex ? task : t));
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([...todos, task]);
    }

    setTask("");
    inputRef.current.focus();
  };

  const handleEdit = (index) => {
    setTask(todos[index]);
    setEditIndex(index);
    inputRef.current.focus();
  };

  const handleDelete = (index) => {
    const filtered = todos.filter((_, i) => i !== index);
    setTodos(filtered);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📝 To-Do List</h1>

      <div style={styles.inputArea}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleAdd} style={styles.button}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul style={styles.list}>
        {todos.map((t, i) => (
          <li key={i} style={styles.listItem}>
            <span>{t}</span>
            <div>
              <button onClick={() => handleEdit(i)} style={styles.editBtn}>
                ✏️
              </button>
              <button onClick={() => handleDelete(i)} style={styles.deleteBtn}>
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    width: "400px",
    margin: "50px 500px",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    background: "#fff",
    fontFamily: "sans-serif",
    
  },
  heading: {
    textAlign: "center",
  },
  inputArea: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  button: {
    padding: "10px 20px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    background: "#f8f8f8",
    marginBottom: "10px",
    borderRadius: "5px",
  },
  editBtn: {
    marginRight: "10px",
    cursor: "pointer",
  },
  deleteBtn: {
    cursor: "pointer",
  },
};

export default App;
