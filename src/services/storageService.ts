export const saveTasks = (tasks: any[]) => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};