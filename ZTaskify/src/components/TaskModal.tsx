import { useState, useEffect, useRef } from 'react';
import { Task, Priority } from '../types';
import { X, Flag, Calendar } from 'lucide-react';

interface Props {
  task: Task | null;
  onSave: (data: Omit<Task, 'id' | 'createdAt' | 'completed'> & { completed?: boolean }) => void;
  onClose: () => void;
}

const priorities: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'text-emerald-400 border-emerald-400/40 bg-emerald-400/10' },
  { value: 'medium', label: 'Medium', color: 'text-amber-400 border-amber-400/40 bg-amber-400/10' },
  { value: 'high', label: 'High', color: 'text-rose-400 border-rose-400/40 bg-rose-400/10' },
];

export default function TaskModal({ task, onSave, onClose }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');
  const [titleError, setTitleError] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setPriority(task.priority);
      setDueDate(task.dueDate ?? '');
    } else {
      setTitle('');
      setDescription('');
      setPriority('medium');
      setDueDate('');
    }
    setTimeout(() => titleRef.current?.focus(), 50);
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { setTitleError(true); return; }
    onSave({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate || null,
    });
  };

  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={handleBackdrop}
    >
      <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl animate-scaleIn">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-700/50">
          <h2 className="text-slate-100 font-semibold text-lg">
            {task ? 'Edit Task' : 'New Task'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-700 transition-all duration-150"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1.5">Title <span className="text-rose-400">*</span></label>
            <input
              ref={titleRef}
              type="text"
              value={title}
              onChange={e => { setTitle(e.target.value); setTitleError(false); }}
              placeholder="What needs to be done?"
              className={`w-full bg-slate-700/50 border rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all duration-200
                focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20
                ${titleError ? 'border-rose-500' : 'border-slate-600'}`}
            />
            {titleError && <p className="text-rose-400 text-xs mt-1.5">Title is required.</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Add a note (optional)"
              rows={3}
              className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none resize-none transition-all duration-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
            />
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">
              <Flag className="inline w-3.5 h-3.5 mr-1" />Priority
            </label>
            <div className="flex gap-2">
              {priorities.map(p => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all duration-150
                    ${priority === p.value ? p.color + ' border-current' : 'text-slate-500 border-slate-600 bg-transparent hover:border-slate-500'}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Due date */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1.5">
              <Calendar className="inline w-3.5 h-3.5 mr-1" />Due Date
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-2.5 text-sm text-white outline-none transition-all duration-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 [color-scheme:dark]"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium text-slate-400 bg-slate-700/40 hover:bg-slate-700 border border-slate-600 transition-all duration-150"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-lg shadow-blue-500/20 transition-all duration-150 active:scale-[0.98]"
            >
              {task ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
