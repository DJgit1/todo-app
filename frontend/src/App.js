import React, { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  useEffect(() => {
    fetch("http://<VM_PUBLIC_IP>:8000/todos")
      .then(res => res.json())
      .then(data => setTodos(data.todos));
  }, []);

  const addTodo = async () => {
    await fetch("http://<VM_PUBLIC_IP>:8000/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task }),
    });
    setTodos([...todos, task]);
    setTask("");
  };

  return (
    <div style={{ margin: "50px" }}>
      <h1>Todo List</h1>
      <input value={task} onChange={(e) => setTask(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
    </div>
  );
}

export default App;
