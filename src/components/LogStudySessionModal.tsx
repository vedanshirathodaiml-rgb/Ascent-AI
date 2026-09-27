import React, { useState } from 'react';
import { Flame, X } from 'lucide-react';
import { StudentProfile } from '../types';

interface LogStudySessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogStudySession: (hours: number, note: string) => void;
  profile: StudentProfile;
}

export const LogStudySessionModal: React.FC<LogStudySessionModalProps> = ({
  isOpen,
  onClose,
  onLogStudySession,
  profile
}) => {
  const [logHours, setLogHours] = useState(2);
  const [logNote, setLogNote] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogStudySession(logHours, logNote);
    onClose();
    setLogNote('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl w-full max-w-md shadow-2xl p-6 space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-[rgba(26,26,28,0.08)]">
          <div className="flex items-center space-x-2 text-[#1a1a1c]">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Flame className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-[#1a1a1c]">
                Log Today&apos;s Study Progress
              </h3>
              <span className="font-mono-tag text-[10px] text-[#66666e]">
                Current Streak: {profile.streakDays} Days
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-[#66666e] hover:text-[#1a1a1c] hover:bg-black/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
              Hours Studied Today *
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="number"
                min={1}
                max={16}
                value={logHours}
                onChange={e => setLogHours(parseInt(e.target.value) || 1)}
                className="w-24 bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-sm text-[#1a1a1c] text-center font-bold focus:outline-none focus:border-[#5c4ad1]"
                required
              />
              <div className="flex items-center gap-1.5 flex-wrap">
                {[1, 2, 3, 4, 6].map(h => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setLogHours(h)}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors border ${
                      logHours === h 
                        ? 'bg-[#5c4ad1] text-white border-[#5c4ad1]' 
                        : 'bg-white border-black/10 text-[#66666e] hover:border-black/20'
                    }`}
                  >
                    {h}h
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
              What did you learn or accomplish today? (Optional)
            </label>
            <textarea
              rows={2}
              value={logNote}
              onChange={e => setLogNote(e.target.value)}
              placeholder="e.g., Solved 2 LeetCode Tree problems and implemented PyTorch transformer attention layer..."
              className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
            />
          </div>

          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/60 text-xs text-amber-900 leading-relaxed">
            Logging this will extend your streak to <strong>{profile.streakDays + 1} consecutive days</strong> and fulfill your daily progress check for today.
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-outline-editorial px-3 py-1.5 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-solid-editorial px-4 py-2 text-xs font-semibold shadow-xs flex items-center space-x-1.5"
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Log Progress &amp; Extend Streak</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
