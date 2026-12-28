export type Task = {
  id: number;
  title: string;
  project: string;
  due: string;
  done: boolean;
};

export function filterTasks(tasks: Task[], query?: string): Task[];
export function addTask(tasks: Task[], title: string, id: number): Task[];
export function toggleTask(tasks: Task[], taskId: number): Task[];
