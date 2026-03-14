import React, { useState, useRef } from "react";

const TodoInput = ({ addTask }) => {
  const [input, setInput] = useState("");
  const inputRef = useRef();

  const handleAdd = () => {
    if (input.trim() === "") {
      alert("Task cannot be empty");
      return;
    }

    addTask(input);
    setInput("");
    inputRef.current.focus();
  };

  return (
    <div className="input-box">
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter your task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleAdd}>Add Task</button>
    </div>
  );
};

export default TodoInput;