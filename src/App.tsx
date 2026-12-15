import { useEffect, useMemo, useState, type FormEvent } from 'react';

type Task = {
  id: string;
  title: string;
  project: string;
  due: string;
  done: boolean;
  opportunityId?: string;
};

type Opportunity = {
  id: string;
  title: string;
  organization: string;
  type: string;
  location: string;
  source_name: string;
  source_url: string;
  is_demo: boolean;
};

const STORAGE_KEY = 'workflow-platform-tasks-v1';
const initialTasks: Task[] = [
  { id: 'seed-1', title: 'Update CV with recent project work', project: 'Career search', due: '', done: false },
  { id: 'seed-2', title: 'Ask a mentor for a CV review', project: 'Career search', due: '', done: false },
  { id: 'seed-3', title: 'Write down two interview examples', project: 'Interview prep', due: '', done: true },
];

function isTask(value: unknown): value is Task {
  if (!value || typeof value !== 'object') return false;
  const task = value as Record<string, unknown>;
  return typeof task.id === 'string'
    && typeof task.title === 'string'
    && typeof task.project === 'string'
    && typeof task.due === 'string'
    && typeof task.done === 'boolean'
    && (task.opportunityId === undefined || typeof task.opportunityId === 'string');
}

function readTasks(): Task[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return initialTasks;
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter(isTask) : initialTasks;
  } catch {
    return initialTasks;
  }
}

function formatDueDate(value: string) {
  if (!value) return 'No date';
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? 'Invalid date' : date.toLocaleDateString();
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(readTasks);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [feedMessage, setFeedMessage] = useState('Checking the shared opportunity feed…');
  const [storageError, setStorageError] = useState('');
  const visibleTasks = useMemo(() => tasks.filter((task) =>
    `${task.title} ${task.project}`.toLowerCase().includes(query.toLowerCase()),
  ), [tasks, query]);
  const completed = tasks.filter((task) => task.done).length;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      setStorageError('');
    } catch (error) {
      console.error('Could not persist workflow tasks:', error);
      setStorageError('Local saving is unavailable. Your changes will not survive a refresh.');
    }
  }, [tasks]);

  useEffect(() => {
    const controller = new AbortController();
    const apiUrl = import.meta.env.VITE_OPPORTUNITY_API_URL
      || (import.meta.env.DEV ? '/api/opportunities/' : '');
    if (!apiUrl) {
      setFeedMessage('Demo deployment. Set VITE_OPPORTUNITY_API_URL to connect the opportunity API.');
      return () => controller.abort();
    }
    async function loadOpportunities() {
      try {
        const response = await fetch(apiUrl, {
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Opportunity feed returned ${response.status}`);
        if (!response.headers.get('content-type')?.includes('application/json')) {
          throw new Error('Opportunity API did not return JSON');
        }
        const payload: { count: number; results: Opportunity[] } = await response.json();
        if (!Array.isArray(payload.results)) throw new Error('Opportunity feed response is missing results');
        setOpportunities(payload.results);
        setFeedMessage(payload.count
          ? `${payload.count} opportunity record(s) available`
          : 'Feed connected; no imported opportunities yet.');
      } catch (error) {
        if (!controller.signal.aborted) {
          setFeedMessage(error instanceof Error ? `Opportunity feed unavailable: ${error.message}` : 'Opportunity feed unavailable.');
        }
      }
    }
    void loadOpportunities();
    return () => controller.abort();
  }, []);

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((current) => [{
      id: crypto.randomUUID(),
      title,
      project: 'Career search',
      due: dueDate,
      done: false,
    }, ...current]);
    setDraft('');
    setDueDate('');
  }

  function addFollowUp(opportunity: Opportunity) {
    const followUpDate = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
    setTasks((current) => [{
      id: crypto.randomUUID(),
      title: `Follow up: ${opportunity.title}`,
      project: opportunity.organization,
      due: followUpDate,
      done: false,
      opportunityId: opportunity.id,
    }, ...current]);
  }

  function toggleTask(id: string) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#home"><span className="brand-mark">o</span> orbit</a>
        <p className="nav-label">CAREER WORKSPACE</p>
        <a className="nav-item active" href="#tasks"><span>▦</span> My tasks <span className="count">{tasks.length - completed}</span></a>
        <a className="nav-item" href="#opportunities"><span>◫</span> Opportunities</a>
        <a className="nav-item" href="#tasks"><span>◎</span> Follow-ups</a>
        <div className="sidebar-bottom"><div className="avatar">JD</div><div><strong>Career workspace</strong><small>Saved in this browser</small></div><span className="dots">···</span></div>
      </aside>
      <section className="content">
        <header className="topbar"><span>Career workspace <span className="muted">/ Follow-ups</span></span><a className="icon-button" href="https://github.com/WreAckLes/workflow-platform/issues/new?template=feature_request.yml" aria-label="Suggest a feature">＋</a></header>
        <div className="page">
          <div className="eyebrow">YOUR CAREER, MADE ACTIONABLE</div>
          <div className="title-row"><div><h1>Keep the next step moving <span>✳</span></h1><p className="subtitle">Turn opportunities into follow-ups you can actually finish.</p></div><button className="primary-button" onClick={() => document.getElementById('new-task')?.focus()}>＋ New task</button></div>
          {storageError && <p className="storage-warning" role="alert">{storageError}</p>}
          <div className="summary"><div><span className="summary-icon">◷</span><div><strong>{tasks.length - completed}</strong><small>tasks remaining</small></div></div><div className="summary-divider"/><div><span className="summary-icon green">✓</span><div><strong>{completed}</strong><small>completed</small></div></div><div className="summary-note">Make progress visible.<br /><b>One follow-up at a time.</b></div></div>
          <section className="opportunity-panel" id="opportunities">
            <div className="list-heading"><div><h2>Opportunities to follow up</h2><p>{feedMessage}</p></div></div>
            {opportunities.length ? <div className="opportunity-list">{opportunities.slice(0, 3).map((opportunity) => <article className="opportunity-item" key={opportunity.id}><div><span className="opportunity-type">{opportunity.type}</span><strong>{opportunity.title}</strong><small>{opportunity.organization} · {opportunity.location} · {opportunity.source_name}{opportunity.is_demo ? ' · sample' : ''}</small></div><button onClick={() => addFollowUp(opportunity)}>＋ Add follow-up</button></article>)}</div> : <p className="feed-empty">Start the opportunity API to connect verified listings. Your task board still works without it.</p>}
          </section>
          <div className="list-heading" id="tasks"><div><h2>My next actions <span className="pill">{visibleTasks.filter((task) => !task.done).length}</span></h2><p>Search, add, schedule, and complete career tasks.</p></div><label className="search">⌕ <input aria-label="Search tasks" placeholder="Search tasks" value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
          <form className="new-task" onSubmit={addTask}><span>＋</span><input id="new-task" aria-label="New task title" placeholder="Add a career task..." value={draft} onChange={(event) => setDraft(event.target.value)} /><input className="due-input" aria-label="Task due date" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} /><button type="submit">Add task</button></form>
          <div className="task-list">{visibleTasks.map((task) => <article className={`task ${task.done ? 'is-done' : ''}`} key={task.id}><button className="check" aria-label={task.done ? `Mark ${task.title} incomplete` : `Complete ${task.title}`} onClick={() => toggleTask(task.id)}>{task.done ? '✓' : ''}</button><div className="task-main"><strong>{task.title}</strong><small>{task.project}{task.opportunityId ? ' · linked opportunity' : ''}</small></div><span className="due">{formatDueDate(task.due)}</span><button className="more" aria-label={`Remove ${task.title}`} onClick={() => setTasks((current) => current.filter((item) => item.id !== task.id))}>×</button></article>)}</div>
          <footer>Small steps, meaningful work. <span>Orbit</span></footer>
        </div>
      </section>
    </main>
  );
}
