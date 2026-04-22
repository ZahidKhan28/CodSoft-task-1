import { useCallback } from 'react';
import { Task } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import WelcomeScreen from './components/WelcomeScreen';
import HomeScreen from './components/HomeScreen';

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function App() {
  const [userName, setUserName] = useLocalStorage<string>('tf_user', '');
  const [tasks, setTasks] = useLocalStorage<Task[]>('tf_tasks', []);

  const handleAddTask = useCallback((data: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const task: Task = {
      ...data,
      id: generateId(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [task, ...prev]);
  }, [setTasks]);

  const handleEditTask = useCallback((id: string, data: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
  }, [setTasks]);

  const handleDeleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, [setTasks]);

  const handleToggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, [setTasks]);

  const handleLogout = useCallback(() => {
    setUserName('');
  }, [setUserName]);

  if (!userName) {
    return <WelcomeScreen onEnter={setUserName} />;
  }

  return (
    <HomeScreen
      userName={userName}
      tasks={tasks}
      onAddTask={handleAddTask}
      onEditTask={handleEditTask}
      onDeleteTask={handleDeleteTask}
      onToggleTask={handleToggleTask}
      onLogout={handleLogout}
    />
  );
}
