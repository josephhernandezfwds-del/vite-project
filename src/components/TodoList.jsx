import { deleteData, patchData } from "../services/fetch";
import TodoItem from "./TodoItem";
import { useState } from "react";

export default function TodoList({ tasks, onToggle }) {
  const [visibleEdit, setVisibleEdit] = useState(null);
  const [textoEdit,setTextoEdit] = useState("")
  async function deleteTask(id) {
    const peticion = await deleteData("tasks",id)
    console.log(peticion);
  }
  async function editTask(id,text) {
    const objEditado = {text:text}
    const peticion = await patchData("tasks",objEditado,id)
    console.log(peticion);
  }
      
  return (
    <section className="todo-list">
      
      {tasks.filter(t => !t.completed).map(task => (
        <TodoItem key={task.id} task={task} onToggle={onToggle} onDelete={() => deleteTask(task.id)} onEdit={()=>{
          localStorage.setItem('idTarea',task.id)
          setVisibleEdit(!visibleEdit)}} />
      ))}
      {visibleEdit && (
        <div className="edit-modal">
          <div className="edit-content">
            <h3>Editar Tarea</h3>
            <input type="text" onChange={(e)=>setTextoEdit(e.target.value)} value={textoEdit} />
            <button onClick={()=>editTask(localStorage.getItem('idTarea'),textoEdit)} className="button guardar">Guardar</button>
            <button className="button cancelar" onClick={() => setVisibleEdit(null)}>Cancelar</button>
          </div>
        </div>
      )}
      

      
    </section>

    ///setTasks(...)
  );
  
}

