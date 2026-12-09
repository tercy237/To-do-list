const KEY = 'tasks';

export const loadTasks = () => {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Could not read tasks from localStorage:', error);
    return [];
  }
};

export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Could not save tasks to localStorage:', error);
  }
};