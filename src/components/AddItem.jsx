import { useState } from "react";
import "../styles/AddItem.css";
import { postData } from "../services/fetch";


export default function AddItem({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text);
    setText("");
    const objTarea= {
        titulo: text,
        completed: false,
        date: new Date().toISOString()
    }
    const peticion = await postData('tasks', objTarea)
  };

  return (
    <form className="add-item" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add Item"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">+</button>
    </form>
  );
}
