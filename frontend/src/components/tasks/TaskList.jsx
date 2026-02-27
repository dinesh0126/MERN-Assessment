export default function TaskList({ tasks, loading, onEdit, onDelete }) {
  return (
    <section className="card">
      <h2>Tasks</h2>
      {loading ? <p>Loading tasks...</p> : null}
      {!loading && tasks.length === 0 ? <p className="subtle">No tasks found.</p> : null}
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task._id}>
            <div>
              <strong>{task.title}</strong>
              <p>{task.description || "No description"}</p>
              <span className="subtle">
                Owner: {task.owner?.email || "Unknown"} | Status: {task.status || "pending"}
              </span>
            </div>
            <div className="row">
              <button type="button" className="secondary" onClick={() => onEdit(task)}>
                Edit
              </button>
              <button type="button" className="danger" onClick={() => onDelete(task._id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
