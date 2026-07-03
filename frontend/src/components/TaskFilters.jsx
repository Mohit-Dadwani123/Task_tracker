import React from 'react';

export default function TaskFilters({ filters, onChange, onReset }) {
  return (
    <div className="filters">
      <div className="section-head">
        <h2>Filters & Sorting</h2>
        <button className="ghost-btn" onClick={onReset}>Reset</button>
      </div>

      <div className="grid-4">
        <label>
          <span>Search</span>
          <input
            value={filters.search}
            onChange={(e) => onChange('search', e.target.value)}
            placeholder="Search tasks"
          />
        </label>

        <label>
          <span>Status</span>
          <select value={filters.status} onChange={(e) => onChange('status', e.target.value)}>
            <option value="">All</option>
            <option value="todo">To Do</option>
            <option value="inProgress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </label>

        <label>
          <span>Priority</span>
          <select value={filters.priority} onChange={(e) => onChange('priority', e.target.value)}>
            <option value="">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        <label>
          <span>Sort</span>
          <select
            value={`${filters.sortBy}:${filters.order}`}
            onChange={(e) => {
              const [sortBy, order] = e.target.value.split(':');
              onChange('sortBy', sortBy);
              onChange('order', order);
            }}
          >
            <option value="createdAt:desc">Newest first</option>
            <option value="createdAt:asc">Oldest first</option>
            <option value="dueDate:asc">Due date ↑</option>
            <option value="dueDate:desc">Due date ↓</option>
            <option value="title:asc">Title A-Z</option>
            <option value="priority:asc">Priority A-Z</option>
          </select>
        </label>
      </div>
    </div>
  );
}
