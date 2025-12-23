export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li>
      <span
        onClick={onToggle}
        style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
      >
        {task.title}
      </span>
      <button onClick={onDelete}>❌</button>
    </li>
  )
}
