import { useState, useEffect } from "react";
import Header from "./pages/Inicion";
import AddItem from "./components/AddItem";
import TodoList from "./components/TodoList";
import CompletedList from "./components/CompletedList";
import Routing from "./routes/Routing";
export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error(err));
  }, [tasks]);
  
  const addTask = async (text) => {
    const newTask = { text, completed: false, date: "Due today" };
    const res = await fetch("http://localhost:3001/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask),
    });
    const savedTask = await res.json();
    setTasks([...tasks, savedTask]);
  };

  const toggleTask = async (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    const updatedTask = { ...task, completed: !task.completed };

    await fetch(`http://localhost:3001/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: updatedTask.completed }),
    });

    setTasks(tasks.map((t) => (t.id === id ? updatedTask : t)));
  };

  return (
    <div className="app">
      <Header />
      <AddItem onAdd={addTask} />
      <TodoList tasks={tasks} onToggle={toggleTask} />
      <CompletedList tasks={tasks} onToggle={toggleTask} />
    </div>
  );
}

// 📌 PUT: editar tarea
const editTask = async (id, newText) => {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  const updatedTask = { ...task, text: newText };

  await fetch(`http://localhost:3001/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedTask),
  });

  // 🔥 aquí está lo importante
  setTasks(tasks.map((t) => (t.id === id ? updatedTask : t)));
};
// export default function App() {
//   const [tasks, setTasks] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:3001/tasks")
//       .then((res) => res.json())
//       .then((data) => setTasks(data))
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <div className="app">
//       <Header />
//       <AddItem onAdd={(text) => console.log(text)} />
//       <TodoList tasks={tasks} onToggle={() => {}} />
//       <CompletedList tasks={tasks} onToggle={() => {}} />
//     </div>
//   );
// }

