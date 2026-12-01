import React, { useState } from "react";
import "./TaskForm.css";

// This single form is used both for creating a new task
// and for editing an existing one, depending on whether
// "editingTask" was passed in from App.js.
function TaskForm({ editingTask, onAdd, onUpdate, onCancel }) {
  const [title, setTitle] = useState(editingTask ? editingTask.title : "");
  const [description, setDescription] = useState(
    editingTask ? editingTask.description : ""
  );
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please give the task a title.");
      return;
    }

    if (editingTask) {
      onUpdate(editingTask.id, title.trim(), description.trim());
    } else {
      onAdd(title.trim(), description.trim());
      setTitle("");
      setDescription("");
    }
    setError("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="field-label" htmlFor="title">
        Title
      </label>
      <input
        id="title"
        type="text"
        placeholder="e.g. Finish project report"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label className="field-label" htmlFor="description">
        Description
      </label>
      <textarea
        id="description"
        placeholder="Add a few details (optional)"
        rows={4}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingTask ? "Save Changes" : "Add Task"}
        </button>
        {editingTask && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
