const TodoList = ({ tasks, deleteTask }) => {
  return (
    <ul style={styles.list}>
      {tasks.map((task, index) => (
        <li key={index} style={styles.item}>
          <span>{task}</span>
          <button onClick={() => deleteTask(index)} style={styles.deleteBtn}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

const styles = {
  list: { listStyle: "none", padding: 0 },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#f9fafb",
    margin: ".5rem 0",
    padding: ".5rem 1rem",
    borderRadius: ".5rem",
  },
  deleteBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: ".4rem",
    padding: ".3rem .7rem",
    cursor: "pointer",
  },
};

export default TodoList;
