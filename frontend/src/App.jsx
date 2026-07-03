import React, { useEffect, useMemo, useState } from 'react';
import api from './api';
import Navbar from './components/Navbar';
import TaskForm from './components/TaskForm';
import TaskFilters from './components/TaskFilters';
import TaskList from './components/TaskList';
import Toast from './components/Toast';

const initialFilters = {
  search: '',
  status: '',
  priority: '',
  sortBy: 'createdAt',
  order: 'desc'
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState(initialFilters);
  const [toast, setToast] = useState({ open: false, type: 'success', message: '' });
  const [loading, setLoading] = useState(false);

  const showToast = (type, message) => {
    setToast({ open: true, type, message });
    window.clearTimeout(window.__toastTimer);
    window.__toastTimer = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, open: false }));
    }, 2400);
  };

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });

      const { data } = await api.get(`/api/tasks?${params.toString()}`);
      setTasks(data);
    } catch (error) {
      showToast('error', error.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters.search, filters.status, filters.priority, filters.sortBy, filters.order]);

  const handleSubmit = async (formData) => {
    try {
      if (editingTask) {
        await api.put(`/api/tasks/${editingTask._id}`, formData);
        showToast('success', 'Task updated successfully');
      } else {
        await api.post('/api/tasks', formData);
        showToast('success', 'Task created successfully');
      }
      setEditingTask(null);
      fetchTasks();
    } catch (error) {
      showToast('error', error.response?.data?.message || 'Operation failed');
      throw error;
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/tasks/${id}`);
      showToast('success', 'Task deleted successfully');
      fetchTasks();
    } catch (error) {
      showToast('error', error.response?.data?.message || 'Delete failed');
    }
  };

  const handleFilterChange = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleReset = () => {
    setFilters(initialFilters);
  };

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.status === 'done').length;
    const inProgress = tasks.filter((t) => t.status === 'inProgress').length;
    const todo = tasks.filter((t) => t.status === 'todo').length;
    return { total, done, inProgress, todo };
  }, [tasks]);

  return (
    <div className="app-shell">
      <Navbar />
      <main className="container">
        <section className="hero">
          <div>
            <p className="eyebrow">MERN Task Tracker</p>
            <h1>Track tasks with clean CRUD, filters, and instant updates.</h1>
            <p className="muted">
              Manage everything from one dashboard with MongoDB-backed persistence and a responsive React UI.
            </p>
          </div>
          <div className="stats-grid">
            <StatCard label="Total" value={stats.total} />
            <StatCard label="To Do" value={stats.todo} />
            <StatCard label="In Progress" value={stats.inProgress} />
            <StatCard label="Done" value={stats.done} />
          </div>
        </section>

        <section className="panel">
          <TaskForm
            key={editingTask?._id || 'new'}
            onSubmit={handleSubmit}
            editingTask={editingTask}
            onCancel={() => setEditingTask(null)}
          />
        </section>

        <section className="panel">
          <TaskFilters
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleReset}
          />
        </section>

        <section className="panel">
          <div className="section-head">
            <h2>Tasks</h2>
            <span className="muted">{loading ? 'Loading...' : `${tasks.length} task(s)`}</span>
          </div>
          <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
        </section>
      </main>

      <Toast open={toast.open} type={toast.type} message={toast.message} />
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <span className="stat-value">{value}</span>
      <span className="muted">{label}</span>
    </div>
  );
}
