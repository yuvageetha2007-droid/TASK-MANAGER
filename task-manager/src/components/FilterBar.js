import React from "react";
import "./FilterBar.css";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "completed", label: "Completed" },
];

function FilterBar({ currentFilter, onChangeFilter }) {
  return (
    <div className="filter-bar">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          className={`filter-btn ${currentFilter === f.key ? "active" : ""}`}
          onClick={() => onChangeFilter(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
