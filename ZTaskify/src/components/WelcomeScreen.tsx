import { useState } from 'react';
import { CheckSquare, ArrowRight } from 'lucide-react';

interface Props {
  onEnter: (name: string) => void;
}

export default function WelcomeScreen({ onEnter }: Props) {
  const [name, setName] = useState('');
  const [touched, setTouched] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) onEnter(name.trim());
    else setTouched(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fadeIn">
        {/* Logo mark */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-2xl shadow-blue-500/30 animate-float">
              <CheckSquare className="w-10 h-10 text-white" strokeWidth={1.5} />
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-slate-900" />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight mb-3">
            Taskflow
          </h1>
          <p className="text-slate-400 text-lg">
            Stay focused. Get things done.
          </p>
        </div>

        {/* Card */}
        <div className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-slate-200 text-xl font-semibold mb-1">Welcome!</h2>
          <p className="text-slate-400 text-sm mb-6">What should we call you?</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={e => { setName(e.target.value); setTouched(false); }}
                className={`w-full bg-slate-700/50 border rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none transition-all duration-200
                  focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20
                  ${touched && !name.trim() ? 'border-rose-500' : 'border-slate-600'}`}
                autoFocus
              />
              {touched && !name.trim() && (
                <p className="text-rose-400 text-sm mt-1.5 animate-shake">Please enter your name to continue.</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-[0.98]"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </div>

        <p className="text-center text-slate-600 text-xs mt-6">
          by ZK.
        </p>
      </div>
    </div>
  );
}
