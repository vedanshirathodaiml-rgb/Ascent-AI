import React, { useState, useMemo } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Sparkles, 
  Clock, 
  BookOpen, 
  ExternalLink, 
  Plus, 
  Target, 
  Award, 
  Lightbulb, 
  ChevronDown, 
  ChevronUp, 
  Download, 
  Share2, 
  Check, 
  Layers, 
  Flame, 
  FileText,
  Bot,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Brain,
  Code,
  Briefcase,
  Users
} from 'lucide-react';
import { CareerRoadmap, RoadmapPhase, RoadmapTask, StudentProfile, TaskCategory } from '../types';
import { triggerConfetti, triggerMilestoneCelebration } from '../services/api';
import { computeCareerReadinessAssessment } from '../services/assessment';

interface RoadmapViewProps {
  roadmap: CareerRoadmap;
  profile: StudentProfile;
  onUpdateRoadmap: (updated: CareerRoadmap) => void;
  onOpenProfile: () => void;
  onAskAI: (initialQuestion: string) => void;
  onNavigateTab?: (tab: 'roadmap' | 'network' | 'internships' | 'progress') => void;
  onExplainTask?: (taskTitle: string) => void;
}

const CATEGORY_COLORS: Record<TaskCategory, { bg: string; text: string; border: string }> = {
  Skill: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20' },
  Project: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  DSA: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20' },
  Tool: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
  Theory: { bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/20' },
  Portfolio: { bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'border-pink-500/20' },
  Networking: { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/20' },
  Interview: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20' }
};

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  roadmap,
  profile,
  onUpdateRoadmap,
  onOpenProfile,
  onAskAI,
  onNavigateTab,
  onExplainTask
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedPhases, setExpandedPhases] = useState<Record<string, boolean>>({
    [roadmap.phases[0]?.id || 'phase-1']: true,
    [roadmap.phases[1]?.id || 'phase-2']: true
  });
  const [addingTaskPhaseId, setAddingTaskPhaseId] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<TaskCategory>('Skill');
  const [newTaskHours, setNewTaskHours] = useState(8);
  const [copiedExport, setCopiedExport] = useState(false);

  const togglePhase = (phaseId: string) => {
    setExpandedPhases(prev => ({
      ...prev,
      [phaseId]: !prev[phaseId]
    }));
  };

  const handleToggleTask = (phaseId: string, taskId: string) => {
    let completedCountBefore = 0;
    let totalTasks = 0;

    roadmap.phases.forEach(p => {
      p.tasks.forEach(t => {
        totalTasks++;
        if (t.completed) completedCountBefore++;
      });
    });

    const updatedPhases = roadmap.phases.map(phase => {
      if (phase.id !== phaseId) return phase;

      const updatedTasks = phase.tasks.map(task => {
        if (task.id !== taskId) return task;
        const nowCompleted = !task.completed;
        if (nowCompleted) {
          triggerConfetti();
        }
        return {
          ...task,
          completed: nowCompleted,
          completedAt: nowCompleted ? new Date().toISOString() : undefined
        };
      });

      // Check if phase was just 100% completed
      const allDone = updatedTasks.every(t => t.completed);
      if (allDone && updatedTasks.length > 0) {
        triggerMilestoneCelebration();
      }

      return {
        ...phase,
        tasks: updatedTasks
      };
    });

    // Recompute total readiness score
    let newCompletedCount = 0;
    updatedPhases.forEach(p => {
      p.tasks.forEach(t => {
        if (t.completed) newCompletedCount++;
      });
    });

    const taskPercentage = totalTasks > 0 ? (newCompletedCount / totalTasks) : 0;
    const baseSkillScore = Math.min(40, profile.currentSkills.length * 6);
    const calculatedReadiness = Math.round(baseSkillScore + taskPercentage * 60);

    onUpdateRoadmap({
      ...roadmap,
      phases: updatedPhases,
      readinessScore: Math.min(100, calculatedReadiness)
    });
  };

  const handleCreateTask = (phaseId: string) => {
    if (!newTaskTitle.trim()) return;

    const newTask: RoadmapTask = {
      id: `task-${Date.now()}`,
      title: newTaskTitle.trim(),
      completed: false,
      category: newTaskCategory,
      estHours: newTaskHours
    };

    const updatedPhases = roadmap.phases.map(phase => {
      if (phase.id !== phaseId) return phase;
      return {
        ...phase,
        tasks: [...phase.tasks, newTask]
      };
    });

    onUpdateRoadmap({
      ...roadmap,
      phases: updatedPhases
    });

    setNewTaskTitle('');
    setAddingTaskPhaseId(null);
  };

  const handleExportRoadmap = () => {
    const text = `# ${roadmap.targetRole} Personalized Roadmap
Prepared for: ${profile.name} (${profile.course} in ${profile.branch})
Readiness Score: ${roadmap.readinessScore}%
Estimated Timeline: ${roadmap.estimatedTimeToReadyMonths} Months

## Strategic Summary
${roadmap.summary}

## Key Skill Gaps to Bridge
${roadmap.skillGaps.map(g => `- ${g}`).join('\n')}

## Recommended Certifications
${roadmap.recommendedCertifications.map(c => `- ${c}`).join('\n')}

---
${roadmap.phases.map((p, idx) => `
### ${p.title} (${p.durationWeeks} Weeks)
${p.description}

**Milestone Capstone Project:** ${p.milestoneProject}

**Tasks:**
${p.tasks.map(t => `- [${t.completed ? 'x' : ' '}] ${t.title} (${t.category}, ~${t.estHours}h)`).join('\n')}
`).join('\n')}
`;

    navigator.clipboard.writeText(text);
    setCopiedExport(true);
    setTimeout(() => setCopiedExport(false), 2500);
  };

  // Stats calculation
  const totalTasks = roadmap.phases.reduce((acc, p) => acc + p.tasks.length, 0);
  const completedTasks = roadmap.phases.reduce(
    (acc, p) => acc + p.tasks.filter(t => t.completed).length,
    0
  );
  const totalEstHours = roadmap.phases.reduce(
    (acc, p) => acc + p.tasks.reduce((sum, t) => sum + (t.estHours || 0), 0),
    0
  );
  const completionPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // AI-Powered Explainable Career Readiness Assessment
  const assessment = useMemo(() => {
    return computeCareerReadinessAssessment(profile, roadmap);
  }, [profile, roadmap]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-16">
      {/* Hero Banner with Credentials Alignment */}
      <div className="relative overflow-hidden rounded-3xl bg-white border border-[rgba(26,26,28,0.08)] p-6 sm:p-10 shadow-xs text-[#1a1a1c]">
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tag px-3 py-1 rounded-full bg-black/[0.04] text-[#1a1a1c] border border-black/[0.06] font-semibold">
                  {profile.course && profile.branch ? `${profile.course} • ${profile.branch}` : 'Academic Profile Pending'}
                </span>
                <span className="font-mono-tag px-3 py-1 rounded-full bg-indigo-50 text-[#5c4ad1] border border-indigo-100 font-semibold flex items-center gap-1">
                  <Target className="w-3.5 h-3.5" />
                  Target: {profile.targetRole || roadmap.targetRole || 'Not Selected Yet'}
                </span>
                <span className="font-mono-tag px-2.5 py-1 rounded-full bg-[#f8f7f4] text-[#66666e] border border-black/[0.06]">
                  ~{roadmap.estimatedTimeToReadyMonths} Months to Ready
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1a1a1c] tracking-tight leading-tight">
                Roadmap to Become a{' '}
                <span className="italic text-[#5c4ad1]">
                  {profile.targetRole || roadmap.targetRole || 'Software Professional'}
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#66666e] leading-relaxed">
                {roadmap.summary || 'Complete your student credentials to generate a customized learning curriculum.'}
              </p>
            </div>

            {/* Improved Career Readiness Assessment Card (Variation 3 Editorial) */}
            <div className="bg-[#f8f7f4] border border-[rgba(26,26,28,0.1)] rounded-2xl p-5 shadow-xs w-full lg:w-[420px] shrink-0 space-y-4 text-[#1a1a1c]">
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-[#5c4ad1]" />
                  <span className="font-mono-tag text-xs font-bold text-[#1a1a1c]">
                    Career Readiness Assessment
                  </span>
                </div>
                <span className="font-mono-tag text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {assessment.readinessLevel}
                </span>
              </div>

              {/* 1. Overall Career Readiness Score out of 100 */}
              <div className="flex items-center justify-between bg-white rounded-xl p-3.5 border border-[rgba(26,26,28,0.08)] shadow-xs">
                <div>
                  <span className="text-xs font-bold text-[#1a1a1c] block">Overall Career Readiness</span>
                  <span className="font-mono-tag text-[10px] text-[#66666e]">
                    {completedTasks} of {totalTasks} milestones verified
                  </span>
                </div>
                <div className="flex items-baseline space-x-1">
                  <span className="font-serif text-3xl font-bold text-[#1a1a1c]">{assessment.overallScore}</span>
                  <span className="text-sm font-semibold text-[#5c4ad1]">/ 100</span>
                </div>
              </div>

              {/* 6 Dimension Scores Breakdown */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                {/* 2. Technical Skills score */}
                <div className="bg-white p-2.5 rounded-xl border border-[rgba(26,26,28,0.06)] shadow-xs">
                  <div className="flex justify-between items-center text-[#66666e] text-[11px] mb-1">
                    <span className="flex items-center gap-1 font-medium"><Code className="w-3 h-3 text-blue-600" /> Tech</span>
                    <span className="font-bold text-[#1a1a1c]">{assessment.technicalSkillsScore}%</span>
                  </div>
                  <div className="w-full bg-[#eee] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#5c4ad1] h-1.5 rounded-full" style={{ width: `${assessment.technicalSkillsScore}%` }} />
                  </div>
                </div>

                {/* 3. Projects score */}
                <div className="bg-white p-2.5 rounded-xl border border-[rgba(26,26,28,0.06)] shadow-xs">
                  <div className="flex justify-between items-center text-[#66666e] text-[11px] mb-1">
                    <span className="flex items-center gap-1 font-medium"><Briefcase className="w-3 h-3 text-emerald-600" /> Projects</span>
                    <span className="font-bold text-[#1a1a1c]">{assessment.projectsScore}%</span>
                  </div>
                  <div className="w-full bg-[#eee] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: `${assessment.projectsScore}%` }} />
                  </div>
                </div>

                {/* 4. DSA score */}
                <div className="bg-white p-2.5 rounded-xl border border-[rgba(26,26,28,0.06)] shadow-xs">
                  <div className="flex justify-between items-center text-[#66666e] text-[11px] mb-1">
                    <span className="flex items-center gap-1 font-medium"><Brain className="w-3 h-3 text-purple-600" /> DSA</span>
                    <span className="font-bold text-[#1a1a1c]">{assessment.dsaScore}%</span>
                  </div>
                  <div className="w-full bg-[#eee] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-purple-600 h-1.5 rounded-full" style={{ width: `${assessment.dsaScore}%` }} />
                  </div>
                </div>

                {/* 5. Communication score */}
                <div className="bg-white p-2.5 rounded-xl border border-[rgba(26,26,28,0.06)] shadow-xs" title="Self-reported by student; not an objectively certified test">
                  <div className="flex justify-between items-center text-[#66666e] text-[11px] mb-1">
                    <span className="flex items-center gap-1 font-medium"><Users className="w-3 h-3 text-cyan-600" /> Comm (Self)</span>
                    <span className="font-bold text-[#1a1a1c]">{assessment.communicationScore}%</span>
                  </div>
                  <div className="w-full bg-[#eee] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-cyan-600 h-1.5 rounded-full" style={{ width: `${assessment.communicationScore}%` }} />
                  </div>
                </div>

                {/* 6. Interview Readiness score */}
                <div className="bg-white p-2.5 rounded-xl border border-[rgba(26,26,28,0.06)] shadow-xs">
                  <div className="flex justify-between items-center text-[#66666e] text-[11px] mb-1">
                    <span className="flex items-center gap-1 font-medium"><TrendingUp className="w-3 h-3 text-amber-600" /> Interview</span>
                    <span className="font-bold text-[#1a1a1c]">{assessment.interviewReadinessScore}%</span>
                  </div>
                  <div className="w-full bg-[#eee] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-amber-600 h-1.5 rounded-full" style={{ width: `${assessment.interviewReadinessScore}%` }} />
                  </div>
                </div>

                {/* 7. Certifications score */}
                <div className="bg-white p-2.5 rounded-xl border border-[rgba(26,26,28,0.06)] shadow-xs">
                  <div className="flex justify-between items-center text-[#66666e] text-[11px] mb-1">
                    <span className="flex items-center gap-1 font-medium"><Award className="w-3 h-3 text-rose-600" /> Certs</span>
                    <span className="font-bold text-[#1a1a1c]">{assessment.certificationsScore}%</span>
                  </div>
                  <div className="w-full bg-[#eee] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-rose-600 h-1.5 rounded-full" style={{ width: `${assessment.certificationsScore}%` }} />
                  </div>
                </div>
              </div>

              {/* 8. Strengths & 9. Skill Gaps Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                {/* 8. Strengths */}
                <div className="bg-white border border-emerald-200 rounded-xl p-3 shadow-xs">
                  <span className="font-bold text-emerald-800 flex items-center gap-1 text-[11px] mb-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Strengths
                  </span>
                  <ul className="space-y-1 text-[11px] text-[#66666e]">
                    {assessment.strengths.slice(0, 2).map((s, idx) => (
                      <li key={idx} className="truncate">✓ {s.title}</li>
                    ))}
                  </ul>
                </div>

                {/* 9. Skill Gaps */}
                <div className="bg-white border border-amber-200 rounded-xl p-3 shadow-xs">
                  <span className="font-bold text-amber-800 flex items-center gap-1 text-[11px] mb-1">
                    <AlertTriangle className="w-3 h-3 text-amber-600" /> Skill Gaps
                  </span>
                  <ul className="space-y-1 text-[11px] text-[#66666e]">
                    {assessment.skillGaps.slice(0, 2).map((g, idx) => (
                      <li key={idx} className="truncate">⚠ {g.skill}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 10. Three Personalized Next Steps */}
              <div className="bg-white border border-[#5c4ad1]/20 rounded-xl p-3.5 space-y-2.5 shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tag text-[10px] font-bold text-[#5c4ad1] block">
                    Top 3 Personalized Next Steps
                  </span>
                  <span className="font-mono-tag text-[9px] text-[#66666e]">
                    Click to proceed
                  </span>
                </div>
                <div className="space-y-1.5">
                  {assessment.top3NextSteps.map((step) => (
                    <div
                      key={step.number}
                      className="group/item flex items-center justify-between p-1.5 rounded-lg hover:bg-black/[0.03] transition-colors border border-transparent hover:border-black/5"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (step.targetTab === 'roadmap') {
                            document.getElementById('roadmap-phases-container')?.scrollIntoView({ behavior: 'smooth' });
                          } else if (onNavigateTab) {
                            onNavigateTab(step.targetTab);
                            triggerConfetti();
                          }
                        }}
                        className="flex items-start space-x-2 text-[11px] text-[#1a1a1c] text-left flex-1 min-w-0"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#5c4ad1] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {step.number}
                        </span>
                        <span className="truncate group-hover/item:text-[#5c4ad1] transition-colors font-medium">
                          {step.title}
                        </span>
                      </button>

                      <div className="flex items-center space-x-1 shrink-0 ml-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onAskAI(
                              step.actionQuery ||
                              `How do I approach this next step for my career as a ${profile.targetRole}: "${step.title}"?`
                            );
                          }}
                          title="Ask AI Mentor about this step"
                          className="p-1 rounded text-[#66666e] hover:text-[#5c4ad1] hover:bg-black/5 transition-colors"
                        >
                          <Sparkles className="w-3 h-3 text-amber-500" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (step.targetTab === 'roadmap') {
                              document.getElementById('roadmap-phases-container')?.scrollIntoView({ behavior: 'smooth' });
                            } else if (onNavigateTab) {
                              onNavigateTab(step.targetTab);
                              triggerConfetti();
                            }
                          }}
                          title={step.actionLabel}
                          className="p-1 rounded text-[#5c4ad1] hover:bg-black/5 transition-colors"
                        >
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Gaps & Recommended Certs Row */}
          <div className="mt-8 pt-6 border-t border-[rgba(26,26,28,0.08)] grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#f8f7f4] rounded-xl p-4 border border-[rgba(26,26,28,0.06)]">
              <div className="flex items-center space-x-2 text-xs font-bold text-amber-800 mb-2">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <span>Identified Priority Skill Gaps to Bridge</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {roadmap.skillGaps.map(gap => (
                  <span
                    key={gap}
                    className="text-[11px] px-2.5 py-1 rounded-md bg-white border border-amber-200 text-amber-900 font-medium"
                  >
                    • {gap}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#f8f7f4] rounded-xl p-4 border border-[rgba(26,26,28,0.06)]">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#5c4ad1] mb-2">
                <Award className="w-4 h-4 text-[#5c4ad1]" />
                <span>Industry Recommended Specializations &amp; Certs</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {roadmap.recommendedCertifications.map(cert => (
                  <span
                    key={cert}
                    className="text-[11px] px-2.5 py-1 rounded-md bg-white border border-indigo-200 text-indigo-950 font-medium truncate max-w-full"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Toolbar & Filters */}
      <div id="roadmap-phases-container" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 scroll-mt-24">
        {/* Category Filter Pills */}
        <div className="flex items-center bg-black/[0.04] p-1 rounded-full border border-black/[0.04] overflow-x-auto scrollbar-none w-fit">
          {['All', 'Skill', 'Project', 'DSA', 'Tool', 'Theory', 'Portfolio', 'Networking', 'Interview'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-white text-[#1a1a1c] shadow-sm'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportRoadmap}
            className="btn-outline-editorial px-4 py-2 text-xs font-semibold flex items-center space-x-1.5"
          >
            {copiedExport ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Copied Markdown!</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Export Roadmap</span>
              </>
            )}
          </button>

          <button
            onClick={onOpenProfile}
            className="btn-solid-editorial px-4 py-2 text-xs font-semibold flex items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Edit Profile &amp; Credentials</span>
          </button>
        </div>
      </div>

      {/* Phases Timeline & Task Cards */}
      <div className="space-y-6">
        {roadmap.phases.length === 0 ? (
          <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-3xl p-8 sm:p-12 text-center shadow-xs space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-[#5c4ad1]/10 text-[#5c4ad1] flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8" />
            </div>
            <div className="max-w-md mx-auto space-y-2">
              <h3 className="font-serif text-2xl font-bold text-[#1a1a1c]">
                Your Roadmap is Ready to Be Built
              </h3>
              <p className="text-xs sm:text-sm text-[#66666e] leading-relaxed">
                As a new student, complete your academic details, technical skills, and target role in your profile. Ascent will synthesize your custom 4-phase career roadmap!
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenProfile}
              className="btn-solid-editorial inline-flex items-center space-x-2 px-6 py-3 rounded-xl text-xs font-semibold shadow-xs"
            >
              <Sparkles className="w-4 h-4" />
              <span>Fill My Information &amp; Generate Roadmap</span>
            </button>
          </div>
        ) : (
          roadmap.phases.map((phase, phaseIdx) => {
          const isExpanded = expandedPhases[phase.id] !== false;
          const phaseTasks = phase.tasks.filter(
            t => selectedCategory === 'All' || t.category === selectedCategory
          );
          const phaseTotal = phase.tasks.length;
          const phaseDone = phase.tasks.filter(t => t.completed).length;
          const phasePercent = phaseTotal > 0 ? Math.round((phaseDone / phaseTotal) * 100) : 0;

          return (
            <div
              key={phase.id}
              className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl overflow-hidden shadow-xs transition-all"
            >
              {/* Phase Header */}
              <div
                onClick={() => togglePhase(phase.id)}
                className="p-5 sm:p-6 bg-[#f8f7f4] hover:bg-[#f3f2ee] cursor-pointer transition-colors flex items-center justify-between border-b border-[rgba(26,26,28,0.08)]"
              >
                <div className="flex items-start sm:items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#1a1a1c] text-white flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 sm:mt-0 font-mono shadow-xs">
                    0{phaseIdx + 1}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1a1a1c]">
                        {phase.title}
                      </h3>
                      <span className="font-mono-tag text-[10px] px-2.5 py-0.5 rounded-full bg-white text-[#66666e] border border-black/5 font-semibold">
                        {phase.durationWeeks} Weeks
                      </span>
                      {phasePercent === 100 && (
                        <span className="font-mono-tag text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                          ✓ Phase Completed
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#66666e] mt-1 max-w-2xl leading-relaxed">
                      {phase.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 shrink-0">
                  <div className="hidden sm:block text-right">
                    <span className="font-mono-tag text-xs font-semibold text-[#1a1a1c]">
                      {phaseDone}/{phaseTotal} done
                    </span>
                    <div className="w-24 bg-black/5 rounded-full h-1.5 mt-1 overflow-hidden">
                      <div
                        className="bg-[#5c4ad1] h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${phasePercent}%` }}
                      />
                    </div>
                  </div>
                  <button className="text-[#66666e] hover:text-[#1a1a1c] p-1">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Phase Content (Expanded) */}
              {isExpanded && (
                <div className="p-5 sm:p-6 space-y-6">
                  {/* Capstone Project Card */}
                  {phase.milestoneProject && (
                    <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 rounded-lg bg-white text-[#5c4ad1] flex items-center justify-center shrink-0 border border-indigo-200 shadow-2xs">
                          <Layers className="w-4 h-4" />
                        </div>
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-mono-tag text-[10px] font-bold text-[#5c4ad1]">
                              Phase Standout Capstone Project
                            </span>
                            <button
                              onClick={() =>
                                onAskAI(
                                  `I want to build this capstone project for ${roadmap.targetRole}: "${phase.milestoneProject}". What exact tech stack, API design, and GitHub README structure should I use?`
                                )
                              }
                              className="text-xs text-[#5c4ad1] hover:underline flex items-center space-x-1 font-semibold"
                            >
                              <Bot className="w-3.5 h-3.5" />
                              <span>Get AI Project Blueprint</span>
                            </button>
                          </div>
                          <h4 className="font-serif text-base font-bold text-[#1a1a1c]">
                            {phase.milestoneProject}
                          </h4>
                          {phase.projectDescription && (
                            <p className="text-xs text-[#66666e] leading-relaxed">
                              {phase.projectDescription}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tasks List */}
                  <div className="space-y-2.5">
                    {phaseTasks.map(task => {
                      const catStyle = CATEGORY_COLORS[task.category] || CATEGORY_COLORS.Skill;

                      return (
                        <div
                          key={task.id}
                          className={`flex items-start sm:items-center justify-between p-3.5 rounded-xl border transition-all ${
                            task.completed
                              ? 'bg-[#f8f7f4]/40 border-[rgba(26,26,28,0.04)] opacity-70'
                              : 'bg-[#f8f7f4] border-[rgba(26,26,28,0.06)] hover:border-[#5c4ad1]/30'
                          }`}
                        >
                          <div className="flex items-start sm:items-center space-x-3 flex-1 min-w-0">
                            <button
                              onClick={() => handleToggleTask(phase.id, task.id)}
                              className="mt-0.5 sm:mt-0 text-[#66666e] hover:text-[#5c4ad1] transition-colors shrink-0"
                            >
                              {task.completed ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                              ) : (
                                <Circle className="w-5 h-5" />
                              )}
                            </button>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`text-sm font-medium ${
                                    task.completed
                                      ? 'line-through text-[#66666e]'
                                      : 'text-[#1a1a1c]'
                                  }`}
                                >
                                  {task.title}
                                </span>
                                <span
                                  className={`font-mono-tag text-[9px] font-bold px-2 py-0.5 rounded-md border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}
                                >
                                  {task.category}
                                </span>
                              </div>

                              {task.resource && (
                                <div className="flex items-center space-x-1.5 text-xs text-[#66666e] mt-1">
                                  <BookOpen className="w-3.5 h-3.5 text-[#5c4ad1]" />
                                  <span className="truncate">{task.resource}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 shrink-0 ml-3">
                            <span className="font-mono-tag text-[10px] text-[#66666e] hidden sm:inline flex items-center gap-1">
                              <Clock className="w-3 h-3 text-[#66666e]" />
                              ~{task.estHours}h
                            </span>
                            {onExplainTask && (
                              <button
                                type="button"
                                onClick={() => onExplainTask(task.title)}
                                title="Get AI Concept Breakdown & Sprint Plan"
                                className="px-2 py-1 rounded-md text-[10px] font-semibold text-[#5c4ad1] bg-[#5c4ad1]/10 hover:bg-[#5c4ad1] hover:text-white transition-all flex items-center space-x-1 shrink-0 cursor-pointer"
                              >
                                <Sparkles className="w-3 h-3" />
                                <span className="hidden sm:inline">AI Guide</span>
                              </button>
                            )}
                            <button
                              onClick={() =>
                                onAskAI(
                                  `Can you explain how to tackle this task: "${task.title}" for a ${profile.branch} student learning ${roadmap.targetRole}? Give me step-by-step guidance and free best resources.`
                                )
                              }
                              title="Ask AI Career Coach for guidance on this task"
                              className="p-1.5 rounded-md text-[#66666e] hover:text-[#5c4ad1] hover:bg-black/5 transition-colors"
                            >
                              <Bot className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {phaseTasks.length === 0 && (
                      <p className="text-xs text-[#66666e] italic py-2">
                        No tasks match the selected category &quot;{selectedCategory}&quot;.
                      </p>
                    )}
                  </div>

                  {/* Add Task Box */}
                  {addingTaskPhaseId === phase.id ? (
                    <div className="p-3.5 rounded-xl bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] space-y-3">
                      <input
                        type="text"
                        value={newTaskTitle}
                        onChange={e => setNewTaskTitle(e.target.value)}
                        placeholder="Task title (e.g., Complete LeetCode 20 Trees & Graphs problems)..."
                        className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                        autoFocus
                      />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <select
                            value={newTaskCategory}
                            onChange={e => setNewTaskCategory(e.target.value as TaskCategory)}
                            className="bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-2.5 py-1 text-xs text-[#1a1a1c] focus:outline-none"
                          >
                            <option value="Skill">Skill</option>
                            <option value="Project">Project</option>
                            <option value="DSA">DSA</option>
                            <option value="Tool">Tool</option>
                            <option value="Theory">Theory</option>
                            <option value="Portfolio">Portfolio</option>
                            <option value="Networking">Networking</option>
                            <option value="Interview">Interview</option>
                          </select>
                          <input
                            type="number"
                            value={newTaskHours}
                            onChange={e => setNewTaskHours(parseInt(e.target.value) || 4)}
                            min={1}
                            max={50}
                            className="w-16 bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-2 py-1 text-xs text-[#1a1a1c] text-center"
                            title="Estimated hours"
                          />
                          <span className="font-mono-tag text-[10px] text-[#66666e]">hours</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setAddingTaskPhaseId(null)}
                            className="btn-outline-editorial px-2.5 py-1 text-xs font-semibold"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleCreateTask(phase.id)}
                            className="btn-solid-editorial px-3 py-1 rounded-lg text-xs font-semibold"
                          >
                            Save Task
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between pt-2 border-t border-[rgba(26,26,28,0.06)]">
                      <button
                        onClick={() => setAddingTaskPhaseId(phase.id)}
                        className="flex items-center space-x-1.5 text-xs text-[#5c4ad1] hover:underline font-semibold transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add custom task to {phase.title.split(':')[0]}</span>
                      </button>

                      <button
                        onClick={() =>
                          onAskAI(
                            `Can you give me an honest review and weekly study plan for this milestone: "${phase.title}" targeting ${roadmap.targetRole}?`
                          )
                        }
                        className="text-xs text-[#5c4ad1] hover:underline flex items-center space-x-1 font-semibold"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>Milestone Coaching Tips</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}
      </div>
    </div>
  );
};
