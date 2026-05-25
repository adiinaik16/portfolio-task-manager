function TaskCard({ task, onDelete, onComplete }) {
  return (
    <div className="task-card">
      <div className="task-header">
        <h3>⚡ {task.title}</h3>
      </div>

      <p className="task-description">{task.description}</p>

      <span
        className={
          task.status === "Completed"
            ? "status-complete"
            : "status-pending"
        }
      >
        {task.status}
      </span>

      <div className="task-actions">
        {task.status !== "Completed" && (
          <button onClick={() => onComplete(task._id)}>
            Mark Complete
          </button>
        )}

        <button onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;