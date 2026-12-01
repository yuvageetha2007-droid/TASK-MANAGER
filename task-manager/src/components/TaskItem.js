import React from "react";
import "./TaskItem.css";

function TaskItem({ task, onEdit, onDelete, onToggleComplete }) {
  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-item-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          title="Mark as completed"
        />
        <div className="task-text">
          <h3>{task.title}</h3>
          {task.description && <p>{task.description}</p>}
          <span className={`status-badge ${task.completed ? "done" : "pending"}`}>
            {task.completed ? "Completed" : "Pending"}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button className="icon-btn" onClick={() => onEdit(task)} title="Edit">
          ✏️
        </button>
        <button
          className="icon-btn"
          onClick={() => onDelete(task.id)}
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
