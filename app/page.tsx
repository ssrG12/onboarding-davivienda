'use client';

import { useState, useEffect } from 'react';
import Input from './components/atoms/Input';
import Button from './components/atoms/Button';
import TaskList from './components/organisms/TaskList';

type Task = {
  id: number;
  text: string;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState('');

  useEffect(() => {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!text) return;

    setTasks([...tasks, { id: Date.now(), text }]);
    setText('');
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Todo App</h1>

      <Input
        placeholder="New task..."
        value={text}
        onChange={(e: any) => setText(e.target.value)}
      />

      <Button text="Add" onClick={addTask} />

      <TaskList tasks={tasks} onDelete={deleteTask} />
    </div>
  );
}