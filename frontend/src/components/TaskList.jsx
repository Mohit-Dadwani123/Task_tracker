import React from 'react';

export default function TaskList({ tasks, onEdit, onDelete }) {
  if (!tasks.length) {
    return <p className="muted empty">No tasks found.</p>;
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <article className="task-card" key={task._id}>
          <div className="task-top">
            <h3>{task.title}</h3>
            <span className={`badge ${task.status}`}>{formatStatus(task.status)}</span>
          </div>

          {task.description && <p className="muted">{task.description}</p>}

          <div className="meta">
            <span>Priority: {task.priority}</span>
            <span>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}</span>
          </div>

          <div className="actions">
            <button className="secondary-btn" onClick={() => onEdit(task)}>Edit</button>
            <button className="danger-btn" onClick={() => onDelete(task._id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}

function formatStatus(status) {
  if (status === 'inProgress') return 'In Progress';
  if (status === 'done') return 'Done';
  return 'To Do';
}
