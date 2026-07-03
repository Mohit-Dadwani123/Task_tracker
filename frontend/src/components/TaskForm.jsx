import React, { useEffect, useState } from 'react';

const empty = {
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  dueDate: ''
};

export default function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || '',
        description: editingTask.description || '',
        status: editingTask.status || 'todo',
        priority: editingTask.priority || 'medium',
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : ''
      });
    } else {
      setForm(empty);
    }
  }, [editingTask]);

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Title is required';
    if (form.title.trim().length < 3) next.title = 'Title must be at least 3 characters';
    if (form.description.length > 500) next.description = 'Description cannot exceed 500 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit({
      ...form,
      dueDate: form.dueDate || null
    });
    if (!editingTask) setForm(empty);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="section-head">
        <h2>{editingTask ? 'Update Task' : 'Create Task'}</h2>
        {editingTask && (
          <button type="button" className="ghost-btn" onClick={onCancel}>
            Cancel edit
          </button>
        )}
      </div>

      <div className="grid-2">
        <label>
          <span>Title *</span>
          <input name="title" value={form.title} onChange={handleChange} placeholder="Task title" />
          {errors.title && <small className="error">{errors.title}</small>}
        </label>

        <label>
          <span>Due date</span>
          <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
        </label>
      </div>

      <label>
        <span>Description</span>
        <textarea
          name="description"
          rows="4"
          value={form.description}
          onChange={handleChange}
          placeholder="Task description"
        />
        {errors.description && <small className="error">{errors.description}</small>}
      </label>

      <div className="grid-2">
        <label>
          <span>Status</span>
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="todo">To Do</option>
            <option value="inProgress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </label>

        <label>
          <span>Priority</span>
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>

      <button className="primary-btn" type="submit">
        {editingTask ? 'Update Task' : 'Add Task'}
      </button>
    </form>
  );
}
