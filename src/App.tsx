import React, { useState } from 'react';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import { useTasks } from './hooks/useTasks';
import { Task } from './types';

const App: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  const handleSave = async (task: Task) => {
    if(taskToEdit) { updateTask(task); setTaskToEdit(null); }
    else { await addTask(task); }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Task Manager</h1>
      <TaskForm taskToEdit={taskToEdit} onSave={handleSave} />
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={setTaskToEdit}
          onDelete={deleteTask}
          onToggleComplete={(id) => {
            const t = tasks.find(t => t.id === id);
            if(t && t.id < 1000) { updateTask({ ...t, isCompleted: !t.isCompleted }); }
          }}
        />
      ))}
    </div>
  );
};

export default App;