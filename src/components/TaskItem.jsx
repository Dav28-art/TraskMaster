export default function TaskItem({ task, onDelete, onToggle }) {
  const isLate =
    task.date && new Date(task.date) < new Date() && !task.completed;

  return (
    <li
      className={`task-item ${task.completed ? "completed" : ""}`}
    >
      <span
        className="task-text"
        onClick={() => onToggle(task.id)}
        style={{
          color: isLate ? "red" : "",
        }}
      >
        {task.text} ({task.category})
      </span>

      <button
        className="btn-delete"
        onClick={() => onDelete(task.id)}
      >
        ×
      </button>
    </li>
  );
}