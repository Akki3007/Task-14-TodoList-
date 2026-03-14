import React from "react";

const TodoTable = ({ tasks, deleteTask }) => {
  return (
    <table className="todo-table">
      <thead>
        <tr>
          <th>S.No</th>
          <th>Task Name</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {tasks.length === 0 ? (
          <tr>
            <td colSpan="3">No tasks available</td>
          </tr>
        ) : (
          tasks.map((task, index) => (
            <tr key={task.id}>
              <td>{index + 1}</td>
              <td>{task.name}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default TodoTable;