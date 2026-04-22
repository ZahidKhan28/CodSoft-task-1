import { useState, useMemo } from 'react';
import { Task, Priority } from '../types';
import TaskCard from './TaskCard';
import TaskModal from './TaskModal';
import { Plus, LogOut, Search, SlidersHorizontal, CheckSquare, ListTodo, Clock } from 'lucide-react';

type Filter = 'all' | 'active' | 'completed';
type SortKey = 'createdAt' | 'dueDate' | 'priority';

const priorityOrder: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

interface Props {
  userName: string;
  tasks: Task[];
  onAddTask: (data: Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
  onEditTask: (id: string, data: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
  onToggleTask: (id: string) => void;
  onLogout: () => void;
}

export default function HomeScreen({ userName, tasks, onAddTask, onEditTask, onDeleteTask, onToggleTask, onLogout }: Props) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortKey>('createdAt');
  const [showSort, setShowSort] = useState(false);

  const stats = useMemo(() => ({
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  }), [tasks]);

  const filtered = useMemo(() => {
    let list = tasks;
    if (filter === 'active') list = list.filter(t => !t.completed);
    if (filter === 'completed') list = list.filter(t => t.completed);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(t => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
    }
    return [...list].sort((a, b) => {
      if (sort === 'priority') return priorityOrder[a.priority] - priorityOrder[b.priority];
      if (sort === 'dueDate') {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [tasks, filter, search, sort]);

  const handleSave = (data: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    if (editingTask) {
      onEditTask(editingTask.id, data);
    } else {
      onAddTask(data);
    }
    setModalOpen(false);
    setEditingTask(null);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/40">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
              <CheckSquare className="w-4 h-4 text-white" strokeWidth={2} />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">Taskflow</span>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors px-2.5 py-1.5 rounded-lg hover:bg-slate-700/40"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign out
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 pb-24">
        {/* Greeting */}
        <div className="pt-8 pb-6">
          <h1 className="text-2xl font-bold text-white">
            {greeting()}, <span className="text-sky-400">{userName}</span> 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            {stats.active === 0 ? 'All caught up! Great work.' : `You have ${stats.active} task${stats.active !== 1 ? 's' : ''} remaining.`}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: 'Total', value: stats.total, icon: ListTodo, color: 'text-sky-400', bg: 'bg-sky-400/10' },
            { label: 'Active', value: stats.active, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
            { label: 'Done', value: stats.completed, icon: CheckSquare, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
          ].map(s => (
            <div key={s.label} className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-3 text-center">
              <div className={`inline-flex p-1.5 rounded-lg ${s.bg} mb-2`}>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + sort */}
        <div className="flex gap-2 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-full bg-slate-800/60 border border-slate-700/50 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all duration-200"
            />
          </div>
          <div className="relative">
            <button
              onClick={() => setShowSort(!showSort)}
              className={`p-2.5 rounded-xl border transition-all duration-150 ${showSort ? 'bg-sky-500/20 border-sky-500/50 text-sky-400' : 'bg-slate-800/60 border-slate-700/50 text-slate-500 hover:text-slate-300'}`}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
            {showSort && (
              <div className="absolute right-0 top-full mt-1 bg-slate-800 border border-slate-700 rounded-xl shadow-xl z-20 min-w-36 overflow-hidden animate-scaleIn">
                {(['createdAt', 'dueDate', 'priority'] as SortKey[]).map(s => (
                  <button
                    key={s}
                    onClick={() => { setSort(s); setShowSort(false); }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${sort === s ? 'text-sky-400 bg-sky-400/10' : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'}`}
                  >
                    {s === 'createdAt' ? 'Date Added' : s === 'dueDate' ? 'Due Date' : 'Priority'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-1.5 mb-5">
          {(['all', 'active', 'completed'] as Filter[]).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 capitalize
                ${filter === f ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/20' : 'text-slate-500 hover:text-slate-300 bg-slate-800/40 border border-slate-700/50'}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Task list */}
        <div className="space-y-2.5">
          {filtered.length === 0 ? (
            <div className="text-center py-16 animate-fadeIn">
              <div className="w-14 h-14 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto mb-4">
                <ListTodo className="w-6 h-6 text-slate-600" />
              </div>
              <p className="text-slate-500 font-medium">
                {search ? 'No tasks match your search.' : filter === 'completed' ? 'No completed tasks yet.' : 'No tasks here. Add one!'}
              </p>
            </div>
          ) : (
            filtered.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={onToggleTask}
                onEdit={handleEdit}
                onDelete={onDeleteTask}
              />
            ))
          )}
        </div>
      </main>

      {/* FAB */}
      <button
        onClick={() => { setEditingTask(null); setModalOpen(true); }}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-br from-sky-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/40 hover:shadow-blue-500/60 transition-all duration-200 hover:scale-105 active:scale-95 z-30"
      >
        <Plus className="w-7 h-7 text-white" strokeWidth={2.5} />
      </button>

      {modalOpen && (
        <TaskModal
          task={editingTask}
          onSave={handleSave}
          onClose={() => { setModalOpen(false); setEditingTask(null); }}
        />
      )}
    </div>
  );
}
