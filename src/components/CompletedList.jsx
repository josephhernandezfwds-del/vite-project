import "../styles/CompletedList.css";
export default function CompletedList({ tasks, onToggle }) {
  const completed = tasks.filter((t) => t.completed);

  return (
    <section>
      <h2>Tareas Completadas</h2>
      <ul>
        {completed.map((task) => (
          <li key={task.id}>
            {task.text} - {task.date}
            <button onClick={() => onToggle(task.id)}>↩</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
