export function filterTasks(tasks, query = '') {
  const normalizedQuery = query.trim().toLowerCase();
  return tasks.filter((task) =>
    `${task.title} ${task.project}`.toLowerCase().includes(normalizedQuery),
  );
}

export function addTask(tasks, title, id) {
  const normalizedTitle = title.trim();
  if (!normalizedTitle) return tasks;
  return [
    { id, title: normalizedTitle, project: 'Inbox', due: 'No date', done: false },
    ...tasks,
  ];
}

export function toggleTask(tasks, taskId) {
  return tasks.map((task) =>
    task.id === taskId ? { ...task, done: !task.done } : task,
  );
}
