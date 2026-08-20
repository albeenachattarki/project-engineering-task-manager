import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const FILTERS = ['all', 'active', 'completed'];

function TaskInput({ value, onChange, onAdd }) {
  return <form className="task-input" onSubmit={(event) => { event.preventDefault(); onAdd(); }}><input aria-label="Task title" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Add a task for today" /><button type="submit">Add</button></form>;
}

function FilterBar({ activeFilter, onFilterChange }) {
  return <div className="filter-bar" role="group" aria-label="Task filters">{FILTERS.map((filter) => <button className={filter === activeFilter ? 'active' : ''} key={filter} onClick={() => onFilterChange(filter)}>{filter[0].toUpperCase() + filter.slice(1)}</button>)}</div>;
}

function TaskRow({ task, onToggle }) {
  return <li><button className={`task-row ${task.completed ? 'completed' : ''}`} onClick={() => onToggle(task.id)}><span className="status" aria-hidden="true">{task.completed ? '✓' : ''}</span><span>{task.title}</span></button></li>;
}

function App() {
  const [draft, setDraft] = useState('');
  const [tasks, setTasks] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');

  function addTask() {
    const title = draft.trim();
    if (title.length === 0) return;
    setTasks((previous) => [...previous, { id: Date.now() + Math.random(), title, completed: false }]);
    setDraft('');
  }

  function toggleTask(id) {
    setTasks((previous) => previous.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  const visibleTasks = useMemo(() => tasks.filter((task) => activeFilter === 'all' || (activeFilter === 'completed' ? task.completed : !task.completed)), [tasks, activeFilter]);
  const remaining = tasks.reduce((count, task) => count + (task.completed ? 0 : 1), 0);

  return <main className="page"><section className="panel"><div className="brand"><span className="brand-mark">TF</span><div><p className="kicker">PAIR PROGRAMMING BUILD</p><h1>Taskflow</h1></div></div><p className="intro">Keep small commitments visible and moving.</p><TaskInput value={draft} onChange={setDraft} onAdd={addTask} /><FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} /><ul className="tasks">{visibleTasks.length ? visibleTasks.map((task) => <TaskRow task={task} onToggle={toggleTask} key={task.id} />) : <li className="empty">Your filtered list is clear.</li>}</ul><p className="remaining"><strong>{remaining}</strong> {remaining === 1 ? 'task' : 'tasks'} remaining</p></section></main>;
}

createRoot(document.getElementById('root')).render(<App />);
