'use client';

import { useEffect, useState } from 'react';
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

  const fetchTasks = async () => {
    const res = await fetch('http://localhost:3001/api/tasks');
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!text) return;

    await fetch('http://localhost:3001/api/tasks', {
      method: 'POST',
      body: JSON.stringify({ text }),
      headers: {
        'Content-Type': 'application/json',
      },
    });

    setText('');
    fetchTasks(); // recargar
  };

  const deleteTask = async (id: number) => {
    await fetch(`http://localhost:3001/api/tasks/${id}`, {
      method: 'DELETE',
    });

    fetchTasks();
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