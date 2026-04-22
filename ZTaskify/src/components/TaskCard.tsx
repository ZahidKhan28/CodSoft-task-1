import { Task, Priority } from '../types';
import { Pencil, Trash2, Calendar, CheckCircle2, Circle, Flag } from 'lucide-react';

const priorityConfig: Record<Priority, { label: string; color: string; bg: string; dot: string }> = {
  high: { label: 'High', color: 'text-rose-400', bg: 'bg-rose-400/10', dot: 'bg-rose-400' },
  medium: { label: 'Medium', color: 'text-amber-400', bg: 'bg-amber-400/10', dot: 'bg-amber-400' },
  low: { label: 'Low', color: 'text-emerald-400', bg: 'bg-emerald-400/10', dot: 'bg-emerald-400' },
};

function formatDate(dateStr: string | null): string | null {
  if (!dateStr) return null;
  const d = new Date(dateStr + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.floor((d.getTime() - today.getTime()) / 86400000);
  if (diff < 0) return `Overdue by ${Math.abs(diff)}d`;
  if (diff === 0) return 'Due today';
  if (diff === 1) return 'Due tomorrow';
  return `Due ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
}

function isOverdue(dateStr: string | null): boolean {
  if (!dateStr) return false;
  const d = new Date(dateStr + 'T00:00:00');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d < today;
}

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }: Props) {
  const p = priorityConfig[task.priority];
  const dateLabel = formatDate(task.dueDate);
  const overdue = !task.completed && isOverdue(task.dueDate);

  return (
    <div
      className={`group relative bg-slate-800/60 border rounded-xl p-4 transition-all duration-300 hover:shadow-lg hover:shadow-black/20 hover:-translate-y-0.5 animate-slideIn
        ${task.completed ? 'border-slate-700/30 opacity-60' : 'border-slate-700/60 hover:border-slate-600'}`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id)}
          className="mt-0.5 flex-shrink-0 text-slate-500 hover:text-sky-400 transition-colors duration-200"
        >
          {task.completed
            ? <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            : <Circle className="w-5 h-5" />}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className={`font-semibold text-sm leading-snug break-words ${task.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>
              {task.title}
            </h3>
            {/* Actions */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0">
              <button
                onClick={() => onEdit(task)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-sky-400 hover:bg-sky-400/10 transition-all duration-150"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 transition-all duration-150"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {task.description && (
            <p className={`text-xs mt-1 leading-relaxed break-words ${task.completed ? 'text-slate-600' : 'text-slate-400'}`}>
              {task.description}
            </p>
          )}

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-2 mt-2.5">
            <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${p.bg} ${p.color}`}>
              <Flag className="w-2.5 h-2.5" />
              {p.label}
            </span>

            {dateLabel && (
              <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full
                ${overdue ? 'bg-rose-400/10 text-rose-400' : 'bg-slate-700/60 text-slate-400'}`}>
                <Calendar className="w-2.5 h-2.5" />
                {dateLabel}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
