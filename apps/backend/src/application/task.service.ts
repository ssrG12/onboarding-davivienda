import { Task } from '../domain/task';

let tasks: Task[] = [];

export const getTasks = () => tasks;

export const addTask = (text: string) => {
  const task = { id: Date.now(), text };
  tasks.push(task);
  return task;
};

export const deleteTask = (id: number) => {
  tasks = tasks.filter((t) => t.id !== id);
};