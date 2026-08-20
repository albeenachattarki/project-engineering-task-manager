import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [title, setTitle] = useState('');
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  const addTask = (event) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((current) => [...current, { id: crypto.randomUUID(), title: trimmed, completed: false }]);
    setTitle('');
  };

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  }), [tasks, filter]);

  const remaining = tasks.filter((task) => !task.completed).length;

  return (
    <main className="shell">
      <section className="card">
        <p className="eyebrow">VIBE VERSION · BUILD 01</p>
        <h1>Taskflow</h1>
        <p className="subtitle">A calm place for the work that matters today.</p>
        <form className="add-form" onSubmit={addTask}>
          <input aria-label="Task title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to get done?" />
          <button type="submit">Add task</button>
        </form>
        <nav className="filters" aria-label="Task filters">
          {['all', 'active', 'completed'].map((name) => <button className={filter === name ? 'selected' : ''} key={name} onClick={() => setFilter(name)}>{name[0].toUpperCase() + name.slice(1)}</button>)}
        </nav>
        <ul className="task-list">
          {visibleTasks.length === 0 && <li className="empty">No tasks here yet. Add one above.</li>}
          {visibleTasks.map((task) => <li key={task.id}><button className={`task ${task.completed ? 'done' : ''}`} onClick={() => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, completed: !item.completed } : item))}><span className="check">{task.completed ? '✓' : ''}</span><span>{task.title}</span></button></li>)}
        </ul>
        <footer>{remaining} {remaining === 1 ? 'task' : 'tasks'} remaining</footer>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
