import React, { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoTable from "./components/TodoTable";
import "./styles/Todo.css";

function App() {

  const [tasks, setTasks] = useState([]);

  const addTask = (taskName) => {

    const newTask = {
      id: Date.now(),
      name: taskName
    };

    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  };

  return (
    <div className="container">

      <h1>Todo List (Table)</h1>

      <TodoInput addTask={addTask} />

      <TodoTable tasks={tasks} deleteTask={deleteTask} />

    </div>
  );
}

export default App;