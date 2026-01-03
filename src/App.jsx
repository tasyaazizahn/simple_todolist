import { useState } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([]); // string untuk menyimpan acitvity
  const [task, setTask] = useState("");

  const addTask = () => {
    if (task.trim() === "") return ;
    setTasks([...tasks, { text: task, done: false }]);
    setTask("");
  }

  const removeTask = (index) => {
    const confirmDelete = window.confirm(
      "Apakah kamu yakin akan menghapus data ini?"
    );
    if (!confirmDelete) return; // jika tidak melakukan confirmDelete maka akan tidak mengembalikan nilai apa-apa.
    const newTasks = tasks.filter((__, i) => i !== index); // friends difilter ditampung oleh variabel newFriends dan jika i tidak sama dengan index, 
    // data akan ditampung pada variabel baru, jika i sama dengan index maka data akan dihapus.
    setTasks(newTasks);
  }

  const toggleDone = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, done: !task.done } : task
    )
    setTasks(updatedTasks);
  }

  return (
    <div>
      <h1>To Do List Hari Ini</h1>
      <input type="text"
        placeholder="Masukkan Nama aktivitas"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTask()}
      />
      <button onClick={addTask}>Tambah</button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <button onClick={() => toggleDone(index)}>{task.text}</button>
            <span>{task.done === true ? "done" : "undone"}</span>
            <button onClick={() => removeTask(index)}>Hapus</button>
          </li>
        ))}
      </ul>
    </div>
  )
}