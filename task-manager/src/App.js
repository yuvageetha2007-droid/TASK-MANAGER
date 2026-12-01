import React, { useState, useEffect } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";

// Key used to store tasks in the browser's Local Storage
const STORAGE_KEY = "task-manager-tasks";

function App() {
  // All tasks live here. We read any saved tasks from Local Storage once,
  // the first time the component is created.
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  // Which task (if any) is currently being edited
  const [editingTask, setEditingTask] = useState(null);

  // Current filter: "all" | "completed" | "pending"
  const [filter, setFilter] = useState("all");

  // Whenever "tasks" changes, save the new list to Local Storage
  // so the data survives a page refresh.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Add a brand new task
  const handleAddTask = (title, description) => {
    const newTask = {
      id: Date.now().toString(),
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // Save edits to an existing task
  const handleUpdateTask = (id, title, description) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title, description } : task
      )
    );
    setEditingTask(null);
  };

  // Remove a task
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingTask && editingTask.id === id) setEditingTask(null);
  };

  // Flip a task between Completed and Pending
  const handleToggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Tasks shown on screen, based on the active filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌿 TaskNest</h1>
        <p className="app-subtitle">A calm, simple way to track your tasks</p>
      </header>

      <main className="app-main">
        <section className="card form-card">
          <h2>{editingTask ? "Edit Task" : "Add a New Task"}</h2>
          <TaskForm
            key={editingTask ? editingTask.id : "new"}
            editingTask={editingTask}
            onAdd={handleAddTask}
            onUpdate={handleUpdateTask}
            onCancel={() => setEditingTask(null)}
          />
        </section>

        <section className="card list-card">
          <div className="list-header">
            <h2>Your Tasks</h2>
            <span className="task-stats">
              {tasks.length} total · {pendingCount} pending ·{" "}
              {completedCount} completed
            </span>
          </div>

          <FilterBar currentFilter={filter} onChangeFilter={setFilter} />

          <TaskList
            tasks={filteredTasks}
            onEdit={setEditingTask}
            onDelete={handleDeleteTask}
            onToggleComplete={handleToggleComplete}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
