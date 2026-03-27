import { useState, useEffect } from 'react';
import { Task } from '../types';
import { saveTasks } from '../services/storageService';
import { useApi } from './useApi';

const sampleTasks: Task[] = [
  { id: 1, title: 'Finish React project', description: 'Complete the StackBlitz starter tasks', isCompleted: false, createdAt: new Date('2026-03-20') },
  { id: 2, title: 'Review PR', description: 'Check pull requests for team', isCompleted: true, createdAt: new Date('2026-03-22') },
  { id: 3, title: 'Team Meeting', description: 'Discuss project roadmap', isCompleted: false, createdAt: new Date('2026-03-23') },
];

export const useTasks = () => {
  const { data: apiTasks, postData } = useApi<any[]>('https://jsonplaceholder.typicode.com/todos');
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : sampleTasks;
  });

  useEffect(() => { saveTasks(tasks); }, [tasks]);

  const combinedTasks: Task[] = [
    ...tasks,
    ...(apiTasks?.slice(0, 10).map(t => ({
      id: t.id + 1000,
      title: t.title,
      description: '',
      isCompleted: t.completed,
      createdAt: new Date(),
    })) || []),
  ];

  const addTask = async (task: Task) => {
    setTasks([task, ...tasks]);
    try { await postData({ title: task.title, completed: task.isCompleted }); }
    catch(err) { console.error('Error posting task to API', err); }
  };
  const updateTask = (updatedTask: Task) => setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  const deleteTask = (id: number) => setTasks(tasks.filter(t => t.id !== id));

  return { tasks: combinedTasks, addTask, updateTask, deleteTask };
};