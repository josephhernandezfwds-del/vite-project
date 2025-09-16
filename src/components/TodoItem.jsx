import '../styles/Todoltem.css'
export default function TodoItem({ task, onToggle, onDelete, onEdit }) {
  return (
    <div className={`todo-item ${task.completed ? "completed" : ""}`}>
      {/* Checkbox para marcar como completada */}
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      {/* Texto de la tarea */}
      <span>{task.text}</span>

      {/* Botones de acción */}
      <div className="botones">
        <button className="button eliminar" onClick={onDelete}>
          Eliminar
        </button>
        <button className="button editar" onClick={() => onEdit(task.id)}>
          Editar
        </button>
      </div>
    </div>
  );
}

