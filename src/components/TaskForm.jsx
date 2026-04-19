import { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Travail");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onAddTask(text, category, date);

    setText("");
    setDate("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Ajouter une tâche..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Travail</option>
        <option>Perso</option>
        <option>Urgent</option>
      </select>

      <button className="btn-add">Ajouter</button>
    </form>
  );
}