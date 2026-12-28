import test from 'node:test';
import assert from 'node:assert/strict';
import { addTask, filterTasks, toggleTask } from '../src/tasks.js';

const tasks = [
  { id: 1, title: 'Review onboarding flow', project: 'Website refresh', due: 'Today', done: false },
  { id: 2, title: 'Write API usage guide', project: 'Developer docs', due: 'Tomorrow', done: true },
];

test('filters tasks by title and project without case sensitivity', () => {
  assert.deepEqual(filterTasks(tasks, 'ONBOARDING').map((task) => task.id), [1]);
  assert.deepEqual(filterTasks(tasks, 'developer').map((task) => task.id), [2]);
  assert.deepEqual(filterTasks(tasks), tasks);
});

test('does not add blank or whitespace-only task titles', () => {
  assert.equal(addTask(tasks, '', 3), tasks);
  assert.equal(addTask(tasks, '   ', 3), tasks);
});

test('adds a trimmed task to Inbox with predictable defaults', () => {
  assert.deepEqual(addTask(tasks, '  Prepare release notes  ', 3), [
    { id: 3, title: 'Prepare release notes', project: 'Inbox', due: 'No date', done: false },
    ...tasks,
  ]);
});

test('toggles completion for the matching task only', () => {
  assert.deepEqual(toggleTask(tasks, 1), [
    { ...tasks[0], done: true },
    tasks[1],
  ]);
  assert.deepEqual(toggleTask(tasks, 999), tasks);
});
