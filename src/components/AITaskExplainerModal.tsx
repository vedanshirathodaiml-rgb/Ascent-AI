import React, { useState, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  HelpCircle, 
  Code2, 
  Target, 
  ArrowRight,
  Lightbulb,
  MessageSquare
} from 'lucide-react';
import { breakdownTaskAPI, TaskBreakdownResult } from '../services/api';

interface AITaskExplainerModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskTitle: string;
  targetRole: string;
  studentMajor: string;
  onAskAIMentor?: (question: string) => void;
}

export const AITaskExplainerModal: React.FC<AITaskExplainerModalProps> = ({
  isOpen,
  onClose,
  taskTitle,
  targetRole,
  studentMajor,
  onAskAIMentor
}) => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<TaskBreakdownResult | null>(null);

  useEffect(() => {
    if (!isOpen || !taskTitle) return;
    let active = true;
    setLoading(true);

    breakdownTaskAPI(taskTitle, targetRole, studentMajor)
      .then(res => {
        if (active) setData(res);
      })
      .catch(err => {
        if (active) {
          setData({
            whyItMatters: `Mastering this topic is an essential milestone for ${targetRole} candidates. Recruiters look for applied understanding rather than pure theoretical knowledge.`,
            actionPlan: [
              'Day 1: Read the official documentation and review source code examples.',
              'Day 2: Implement a self-contained feature or utility handling typical edge cases.',
              'Day 3: Write tests, document performance trade-offs, and commit to GitHub.'
            ],
            miniProject: `Build a minimal prototype demonstrating "${taskTitle}" and publish a clean README.`,
            interviewQuestion: `How does your implementation handle scale and failure modes in a high-concurrency production setting?`
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, taskTitle, targetRole, studentMajor]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="bg-white border border-[rgba(26,26,28,0.12)] rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 transition-colors"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[rgba(26,26,28,0.08)] bg-[#fcfbf9] flex items-start justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#5c4ad1]/10 text-[#5c4ad1] flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-mono-tag text-[10px] text-[#5c4ad1] uppercase tracking-wider font-bold">
                AI Roadmap Mastery Guide
              </span>
              <h3 className="font-serif text-xl font-bold text-[#1a1a1c] mt-0.5 leading-snug">
                {taskTitle}
              </h3>
              <p className="text-xs text-[#66666e]">
                Target: {targetRole} • Curriculum Analysis
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 text-[#66666e] hover:text-[#1a1a1c] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-3">
              <div className="w-8 h-8 border-3 border-[#5c4ad1] border-t-transparent rounded-full animate-spin" />
              <p className="text-xs text-[#66666e] animate-pulse">
                Synthesizing expert learning plan with Gemini 3.8 Flash...
              </p>
            </div>
          ) : data ? (
            <div className="space-y-4">
              {/* Why it matters */}
              <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100">
                <div className="flex items-center space-x-2 text-xs font-bold text-indigo-950 mb-1">
                  <Target className="w-4 h-4 text-[#5c4ad1]" />
                  <span>Why Top Hiring Teams Look For This</span>
                </div>
                <p className="text-xs text-indigo-900 leading-relaxed">
                  {data.whyItMatters}
                </p>
              </div>

              {/* 3-Step Action Plan */}
              <div>
                <h4 className="text-xs font-bold text-[#1a1a1c] uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span>Sprint Action Plan</span>
                </h4>
                <div className="space-y-2">
                  {data.actionPlan.map((step, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#f8f7f4] border border-[rgba(26,26,28,0.06)] text-xs text-[#1a1a1c] flex items-start space-x-2.5">
                      <span className="w-5 h-5 rounded-full bg-white border border-[rgba(26,26,28,0.1)] flex items-center justify-center font-mono font-bold text-[10px] text-[#5c4ad1] shrink-0">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mini Project Idea */}
              <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/70">
                <div className="flex items-center space-x-2 text-xs font-bold text-emerald-950 mb-1">
                  <Code2 className="w-4 h-4 text-emerald-600" />
                  <span>Proof-of-Work Mini Project</span>
                </div>
                <p className="text-xs text-emerald-900 leading-relaxed">
                  {data.miniProject}
                </p>
              </div>

              {/* Real Interview Question */}
              <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/70">
                <div className="flex items-center space-x-2 text-xs font-bold text-amber-950 mb-1">
                  <HelpCircle className="w-4 h-4 text-amber-600" />
                  <span>Common Interview Question on This Topic</span>
                </div>
                <p className="text-xs text-amber-900 italic font-serif text-[13px] leading-relaxed">
                  &ldquo;{data.interviewQuestion}&rdquo;
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-between">
                {onAskAIMentor ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onAskAIMentor(`How do I effectively practice "${taskTitle}" and prepare for technical questions on it?`);
                    }}
                    className="text-xs font-semibold text-[#5c4ad1] hover:underline flex items-center space-x-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Ask AI Mentor for Code Example →</span>
                  </button>
                ) : <div />}

                <button
                  onClick={onClose}
                  className="btn-solid-editorial py-2 px-5 rounded-xl text-xs font-semibold"
                >
                  Got It
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
