import { useState } from "react";

const TodoForm = ({ addTask }) => {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim()) {
      addTask(task);
      setTask("");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task..."
        style={styles.input}
      />
      <button type="submit" style={styles.button}>
        Add Task
      </button>
    </form>
  );
};

const styles = {
  form: { display: "flex", gap: ".5rem" },
  input: {
    flex: 1,
    padding: ".5rem .75rem",
    borderRadius: ".5rem",
    border: "1px solid #ddd",
  },
  button: {
    padding: ".5rem 1rem",
    borderRadius: ".5rem",
    border: "none",
    background: "#3b82f6",
    color: "#fff",
    cursor: "pointer",
  },
};

export default TodoForm;
