import { useMemo, useState, type FormEvent } from 'react';

type Task = { id: number; title: string; project: string; due: string; done: boolean };

const initialTasks: Task[] = [
  { id: 1, title: 'Review onboarding flow', project: 'Website refresh', due: 'Today', done: false },
  { id: 2, title: 'Write API usage guide', project: 'Developer docs', due: 'Today', done: false },
  { id: 3, title: 'Share first design pass', project: 'Mobile app', due: 'Tomorrow', done: true },
  { id: 4, title: 'Plan sprint priorities', project: 'Website refresh', due: 'Fri, Dec 19', done: false },
];

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const visibleTasks = useMemo(() => tasks.filter((task) =>
    `${task.title} ${task.project}`.toLowerCase().includes(query.toLowerCase()),
  ), [tasks, query]);
  const completed = tasks.filter((task) => task.done).length;

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [{ id: Date.now(), title, project: 'Inbox', due: 'No date', done: false }, ...current]);
    setDraft('');
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#home"><span className="brand-mark">o</span> orbit</a>
        <p className="nav-label">WORKSPACE</p>
        <a className="nav-item active" href="#inbox"><span>▦</span> My tasks <span className="count">{tasks.length - completed}</span></a>
        <a className="nav-item" href="#projects"><span>◫</span> Projects</a>
        <a className="nav-item" href="#inbox"><span>◎</span> Inbox</a>
        <div className="sidebar-bottom"><div className="avatar">JD</div><div><strong>Jordan Davis</strong><small>Personal workspace</small></div><span className="dots">···</span></div>
      </aside>
      <section className="content">
        <header className="topbar"><span>Workspace <span className="muted">/ My tasks</span></span><button className="icon-button" aria-label="Notifications">♧</button></header>
        <div className="page">
          <div className="eyebrow">MONDAY, DECEMBER 15</div>
          <div className="title-row"><div><h1>Good morning, Jordan <span>✳</span></h1><p className="subtitle">A little progress adds up. Here's your focus for today.</p></div><button className="primary-button" onClick={() => document.getElementById('new-task')?.focus()}>＋ New task</button></div>
          <div className="summary"><div><span className="summary-icon">◷</span><div><strong>{tasks.length - completed}</strong><small>tasks remaining</small></div></div><div className="summary-divider"/><div><span className="summary-icon green">✓</span><div><strong>{completed}</strong><small>completed this week</small></div></div><div className="summary-note">You're on a roll.<br /><b>Keep the momentum going.</b></div></div>
          <div className="list-heading"><div><h2>Today's focus <span className="pill">{visibleTasks.filter((task) => !task.done).length}</span></h2><p>Make space for what matters.</p></div><label className="search">⌕ <input aria-label="Search tasks" placeholder="Search tasks" value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
          <form className="new-task" onSubmit={addTask}><span>＋</span><input id="new-task" aria-label="New task title" placeholder="Add a task to your list..." value={draft} onChange={(event) => setDraft(event.target.value)} /><button type="submit">Add task</button></form>
          <div className="task-list">{visibleTasks.map((task) => <article className={`task ${task.done ? 'is-done' : ''}`} key={task.id}><button className="check" aria-label={task.done ? `Mark ${task.title} incomplete` : `Complete ${task.title}`} onClick={() => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, done: !item.done } : item))}>{task.done ? '✓' : ''}</button><div className="task-main"><strong>{task.title}</strong><small>{task.project}</small></div><span className="due">{task.due}</span><button className="more" aria-label={`More options for ${task.title}`}>···</button></article>)}</div>
          <footer>Small steps, meaningful work. <span>Orbit</span></footer>
        </div>
      </section>
    </main>
  );
}
