function TaskCard({ task, onDelete, onComplete }) {
  return (
    <div className="task-card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <span>{task.status}</span>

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