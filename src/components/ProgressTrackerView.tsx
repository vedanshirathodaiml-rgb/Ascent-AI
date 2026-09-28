import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Flame, 
  Clock, 
  Award, 
  CheckCircle2, 
  Calendar, 
  Compass, 
  Share2, 
  Download, 
  Sparkles, 
  Check, 
  Plus, 
  BarChart3,
  Layers,
  Briefcase,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Brain,
  Target,
  Code,
  Users,
  ShieldAlert,
  ListChecks
} from 'lucide-react';
import { StudentProfile, CareerRoadmap, AchievementBadge, InternshipOpportunity } from '../types';
import { triggerConfetti, triggerMilestoneCelebration } from '../services/api';
import { computeCareerReadinessAssessment } from '../services/assessment';

interface ProgressTrackerViewProps {
  profile: StudentProfile;
  roadmap: CareerRoadmap;
  internships: InternshipOpportunity[];
  badges: AchievementBadge[];
  onLogStudySession: (hours: number, note: string) => void;
  onNavigateTab?: (tab: 'roadmap' | 'network' | 'internships' | 'progress') => void;
  onAskAI?: (question: string) => void;
}

export const ProgressTrackerView: React.FC<ProgressTrackerViewProps> = ({
  profile,
  roadmap,
  internships,
  badges,
  onLogStudySession,
  onNavigateTab,
  onAskAI
}) => {
  const [logHours, setLogHours] = useState(2);
  const [logNote, setLogNote] = useState('');
  const [showLogModal, setShowLogModal] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Compute metrics
  const totalTasks = roadmap.phases.reduce((acc, p) => acc + p.tasks.length, 0);
  const completedTasks = roadmap.phases.reduce(
    (acc, p) => acc + p.tasks.filter(t => t.completed).length,
    0
  );
  const roadmapTaskRatio = totalTasks > 0 ? (completedTasks / totalTasks) : 0;

  // AI-Powered Career Readiness Assessment
  const assessment = useMemo(() => {
    return computeCareerReadinessAssessment(profile, roadmap, internships);
  }, [profile, roadmap, internships]);

  // Sub-scores
  const roadmapScore = Math.round(roadmapTaskRatio * 100);
  const skillScore = Math.min(100, Math.round((profile.currentSkills.length / 8) * 100));
  const appliedCount = internships.filter(i => i.status !== 'Saved').length;
  const applicationScore = Math.min(100, appliedCount * 25);
  const overallReadiness = assessment.overallScore;

  const handleConfirmLog = (e: React.FormEvent) => {
    e.preventDefault();
    onLogStudySession(logHours, logNote);
    setShowLogModal(false);
    setLogNote('');
    triggerConfetti();
  };

  const handleCopySummary = () => {
    const summary = `
=== ASCENT CAREER READINESS REPORT ===
Student: ${profile.name}
Program: ${profile.course} in ${profile.branch} (${profile.currentYear})
Target Role: ${profile.targetRole}
Overall Career Readiness Score: ${overallReadiness}/100 (${assessment.readinessLevel})
Milestones Completed: ${completedTasks} / ${totalTasks}
Active Study Streak: ${profile.streakDays} Days | Total Study Hours: ${profile.totalStudyHours}h

Strengths:
${assessment.strengths.map(s => `✓ ${s.title}: ${s.detail}`).join('\n')}

Skill Gaps to Bridge:
${assessment.skillGaps.map(g => `⚠ ${g.skill} (${g.priority} Priority) - ${g.recommendation}`).join('\n')}

Top 3 Next Actions:
${assessment.top3NextSteps.map(step => `${step.number}. ${step.title} - ${step.description}`).join('\n')}

Core Verified Skills:
${profile.currentSkills.map(s => `• ${s.name} (${s.level})`).join('\n')}

Generated via Ascent Student Guidance Network
`;
    navigator.clipboard.writeText(summary.trim());
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto">
      {/* Top Banner - Variation 3 Editorial */}
      <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="font-mono-tag text-[#5c4ad1] font-semibold tracking-wider block">
              {profile.name}&apos;s Career Readiness &amp; Growth Analytics
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1a1a1c] tracking-tight leading-tight">
              Personal Progress &amp; Standing
            </h1>
            <p className="text-sm text-[#66666e] max-w-xl leading-relaxed">
              {profile.course && profile.branch ? `${profile.course} in ${profile.branch}` : 'Academic Profile Pending'} {profile.college ? `• ${profile.college}` : ''} • Target: <span className="font-medium text-[#1a1a1c]">{profile.targetRole || 'Not Selected Yet'}</span>
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={() => setShowLogModal(true)}
              className="btn-solid-editorial flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold shadow-xs"
            >
              <Flame className="w-4 h-4 text-amber-400" />
              <span>Log Study Hours</span>
            </button>

            <button
              onClick={handleCopySummary}
              className="btn-outline-editorial flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold"
            >
              {copiedSummary ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 text-[#66666e]" />
                  <span>Export Report</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* HACKATHON CORE FOCUS 1: WHERE YOU STAND TODAY (VARIATION 3)   */}
      {/* ============================================================== */}
      <section className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[rgba(26,26,28,0.08)]">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <Compass className="w-5 h-5 text-[#5c4ad1]" />
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1a1a1c] tracking-tight">
                Where You Stand Today
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#66666e]">
              AI-evaluated employability baseline based on your {profile.course} in {profile.branch} coursework, active skills, and milestones.
            </p>
          </div>

          <div className="flex items-center space-x-4 bg-[#f8f7f4] px-4 py-2.5 rounded-xl border border-[rgba(26,26,28,0.08)] shrink-0">
            <div>
              <span className="font-mono-tag text-[10px] text-[#66666e] block font-semibold">Readiness Level</span>
              <span className="text-xs font-bold text-emerald-700">{assessment.readinessLevel}</span>
            </div>
            <div className="h-8 w-px bg-black/[0.08]" />
            <div className="text-right">
              <span className="font-mono-tag text-[10px] text-[#66666e] block font-semibold">Career Score</span>
              <div className="flex items-baseline space-x-1">
                <span className="font-serif text-3xl font-bold text-[#1a1a1c]">{assessment.overallScore}</span>
                <span className="text-xs font-semibold text-[#5c4ad1]">/ 100</span>
              </div>
            </div>
          </div>
        </div>

        {/* Credentials Context Bar - Zero-Pill Quiet Metadata */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#66666e] py-1 border-b border-[rgba(26,26,28,0.04)]">
          <span className="font-semibold text-[#1a1a1c]">
            {profile.course} in {profile.branch} {profile.cgpa ? `(CGPA: ${profile.cgpa})` : ''}
          </span>
          <span aria-hidden="true" className="text-black/30">·</span>
          <span>DSA: <strong className="text-[#1a1a1c] font-medium">{profile.dsaLevel || 'Intermediate'}</strong></span>
          <span aria-hidden="true" className="text-black/30">·</span>
          <span>Projects: <strong className="text-[#1a1a1c] font-medium">{profile.projects?.length || 0} Recorded</strong></span>
          <span aria-hidden="true" className="text-black/30">·</span>
          <span>Internship: <strong className="text-[#1a1a1c] font-medium">{profile.hasInternshipExperience ? 'Experienced' : 'Seeking 1st'}</strong></span>
          <span aria-hidden="true" className="text-black/30">·</span>
          <span>Certifications: <strong className="text-[#1a1a1c] font-medium">{profile.certifications?.length || 0}</strong></span>
          <span aria-hidden="true" className="text-black/30">·</span>
          <span>Comm: <strong className="text-[#1a1a1c] font-medium">{profile.communicationProfile?.selfAssessment || 'Intermediate'}</strong> (Self-Reported)</span>
        </div>

        {/* Explainable Score Narrative */}
        <div className="bg-[#f8f7f4] border border-[rgba(26,26,28,0.08)] rounded-xl p-4 text-xs sm:text-sm text-[#1a1a1c] leading-relaxed flex items-start space-x-3">
          <Sparkles className="w-5 h-5 text-[#5c4ad1] shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="font-serif text-[15px] italic text-[#1a1a1c]">{assessment.explanation}</p>
            <p className="text-[11px] text-[#66666e]">
              * Note: {assessment.communicationDisclaimer}
            </p>
          </div>
        </div>

        {/* 3 Pillars: Strengths, Skill Gaps, Areas Needing Improvement */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Strengths */}
          <div className="bg-[#f8f7f4] border border-[rgba(26,26,28,0.08)] rounded-xl p-5 space-y-3">
            <div className="flex items-center space-x-2 text-emerald-800 pb-2 border-b border-[rgba(26,26,28,0.08)]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <h3 className="font-serif text-lg font-semibold text-[#1a1a1c]">Verified Strengths</h3>
            </div>
            <div className="space-y-2.5">
              {assessment.strengths.map((item, idx) => (
                <div key={idx} className="bg-white border border-[rgba(26,26,28,0.06)] rounded-lg p-3 shadow-xs">
                  <span className="text-xs font-semibold text-[#1a1a1c] block">
                    ✓ {item.title}
                  </span>
                  <span className="text-[11px] text-[#66666e] mt-0.5 block leading-normal">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Gaps */}
          <div className="bg-[#f8f7f4] border border-[rgba(26,26,28,0.08)] rounded-xl p-5 space-y-3">
            <div className="flex items-center space-x-2 text-amber-800 pb-2 border-b border-[rgba(26,26,28,0.08)]">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <h3 className="font-serif text-lg font-semibold text-[#1a1a1c]">Target Skill Gaps</h3>
            </div>
            <div className="space-y-2.5">
              {assessment.skillGaps.map((item, idx) => (
                <div key={idx} className="bg-white border border-[rgba(26,26,28,0.06)] rounded-lg p-3 shadow-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-[#1a1a1c]">
                      ⚠ {item.skill}
                    </span>
                    <span className="font-mono-tag text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                      {item.priority}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#66666e] block leading-normal">
                    {item.recommendation}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Areas Needing Improvement */}
          <div className="bg-[#f8f7f4] border border-[rgba(26,26,28,0.08)] rounded-xl p-5 space-y-3">
            <div className="flex items-center space-x-2 text-[#5c4ad1] pb-2 border-b border-[rgba(26,26,28,0.08)]">
              <ShieldAlert className="w-4 h-4 text-[#5c4ad1]" />
              <h3 className="font-serif text-lg font-semibold text-[#1a1a1c]">Areas Needing Focus</h3>
            </div>
            <div className="space-y-2.5">
              {assessment.areasNeedingImprovement.map((item, idx) => (
                <div key={idx} className="bg-white border border-[rgba(26,26,28,0.06)] rounded-lg p-3 shadow-xs">
                  <span className="text-xs font-semibold text-[#1a1a1c] block">
                    • {item.area}
                  </span>
                  <span className="text-[11px] text-[#66666e] mt-0.5 block leading-normal">
                    {item.advice}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* HACKATHON CORE FOCUS 2: WHAT YOU NEED TO DO NEXT (VARIATION 3)*/}
      {/* ============================================================== */}
      <section className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[rgba(26,26,28,0.08)]">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <ListChecks className="w-5 h-5 text-[#5c4ad1]" />
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1a1a1c] tracking-tight">
                What You Need To Do Next
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#66666e]">
              Top 3 prioritized steps tailored to bridge your current skill gaps and accelerate readiness for <span className="text-[#5c4ad1] font-semibold">{profile.targetRole}</span>.
            </p>
          </div>
          <span className="font-mono-tag text-xs font-semibold text-[#5c4ad1] px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 w-fit">
            Next Action Sprints
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {assessment.top3NextSteps.map((step) => (
            <div
              key={step.number}
              className="bg-[#f8f7f4] border border-[rgba(26,26,28,0.08)] hover:border-[#5c4ad1]/40 rounded-xl p-5 transition-all flex flex-col justify-between group shadow-xs relative"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-7 h-7 rounded-lg bg-[#1a1a1c] text-white font-mono font-bold text-xs flex items-center justify-center shadow-xs">
                    0{step.number}
                  </span>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-mono-tag text-[10px] text-[#66666e]">
                      {step.category}
                    </span>
                    {onAskAI && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAskAI(
                            step.actionQuery ||
                            `How should I approach this next step for my ${profile.targetRole} career: "${step.title}"?`
                          );
                        }}
                        title="Get AI Mentor guidance on this step"
                        className="p-1 rounded-md hover:bg-black/5 text-[#5c4ad1] transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="font-serif text-lg font-bold text-[#1a1a1c] group-hover:text-[#5c4ad1] transition-colors leading-snug">
                  {step.title}
                </h3>

                <p className="text-xs text-[#66666e] leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[rgba(26,26,28,0.08)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (onNavigateTab) {
                      onNavigateTab(step.targetTab);
                      triggerConfetti();
                    }
                  }}
                  className="flex items-center space-x-1.5 text-xs font-semibold text-[#5c4ad1] hover:text-[#4536a0] group/btn text-left"
                >
                  <span className="underline underline-offset-2">{step.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
                </button>

                {onAskAI && (
                  <button
                    type="button"
                    onClick={() => {
                      onAskAI(
                        step.actionQuery ||
                        `How should I approach this next step for my ${profile.targetRole} career: "${step.title}"?`
                      );
                    }}
                    className="font-mono-tag text-[10px] text-[#66666e] hover:text-[#1a1a1c] flex items-center gap-1 transition-colors px-2 py-1 rounded hover:bg-black/5"
                  >
                    <span>AI Tips</span>
                    <Sparkles className="w-2.5 h-2.5 text-amber-500" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Primary KPI Grid - Variation 3 Clean Editorial */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Overall Readiness Index Card */}
        <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#66666e] mb-1">
              <span className="font-mono-tag text-[10px]">Readiness Index</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="font-serif text-4xl font-bold text-[#1a1a1c]">{overallReadiness}%</span>
              <span className="text-xs font-semibold text-emerald-700">Intern Ready</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-[#f8f7f4] rounded-full h-1.5 overflow-hidden border border-black/5">
              <div
                className="bg-[#5c4ad1] h-1.5 rounded-full transition-all duration-700"
                style={{ width: `${overallReadiness}%` }}
              />
            </div>
            <span className="font-mono-tag text-[10px] text-[#66666e] mt-1.5 block">
              Across 4 core dimensions
            </span>
          </div>
        </div>

        {/* Study Streak Card */}
        <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#66666e] mb-1">
              <span className="font-mono-tag text-[10px]">Study Streak</span>
              <Flame className="w-4 h-4 text-amber-500" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="font-serif text-4xl font-bold text-[#1a1a1c]">{profile.streakDays}</span>
              <span className="text-xs font-semibold text-[#66666e]">Days Consecutive</span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-[#66666e] pt-2 border-t border-[rgba(26,26,28,0.06)]">
            <span>Total Hours Logged:</span>
            <span className="font-semibold text-[#1a1a1c] font-mono">{profile.totalStudyHours} hrs</span>
          </div>
        </div>

        {/* Roadmap Milestones Completed */}
        <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#66666e] mb-1">
              <span className="font-mono-tag text-[10px]">Roadmap Tasks</span>
              <CheckCircle2 className="w-4 h-4 text-[#5c4ad1]" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="font-serif text-4xl font-bold text-[#1a1a1c]">{completedTasks}</span>
              <span className="text-xs font-semibold text-[#66666e]">/ {totalTasks} Tasks</span>
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-[#f8f7f4] rounded-full h-1.5 overflow-hidden border border-black/5">
              <div
                className="bg-[#5c4ad1] h-1.5 rounded-full transition-all duration-700"
                style={{ width: `${roadmapScore}%` }}
              />
            </div>
            <span className="font-mono-tag text-[10px] text-[#66666e] mt-1.5 block">
              {roadmapScore}% syllabus finished
            </span>
          </div>
        </div>

        {/* Internships in Pipeline */}
        <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#66666e] mb-1">
              <span className="font-mono-tag text-[10px]">Applications</span>
              <Briefcase className="w-4 h-4 text-[#5c4ad1]" />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="font-serif text-4xl font-bold text-[#1a1a1c]">{appliedCount}</span>
              <span className="text-xs font-semibold text-[#66666e]">Active Roles</span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-[#66666e] pt-2 border-t border-[rgba(26,26,28,0.06)]">
            <span>Interviewing:</span>
            <span className="font-semibold text-[#1a1a1c]">
              {internships.filter(i => i.status === 'Interviewing').length} Rounds
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Dimension Breakdown & Streak Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: 4-Pillar Readiness Gauge */}
        <div className="lg:col-span-2 bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#1a1a1c]">4-Pillar Competency Breakdown</h3>
              <p className="text-xs text-[#66666e]">
                How recruiters and mentors gauge candidate readiness for {profile.targetRole}
              </p>
            </div>
            <span className="font-mono-tag text-xs font-bold text-[#5c4ad1] bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
              Live Index
            </span>
          </div>

          <div className="space-y-4">
            {/* Pillar 1 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#1a1a1c]">1. Roadmap &amp; Theory Mastery (Weight: 45%)</span>
                <span className="text-[#5c4ad1] font-mono">{roadmapScore}%</span>
              </div>
              <div className="w-full bg-[#f8f7f4] rounded-full h-2 overflow-hidden border border-black/5">
                <div
                  className="bg-[#5c4ad1] h-2 rounded-full transition-all duration-500"
                  style={{ width: `${roadmapScore}%` }}
                />
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#1a1a1c]">2. Technical Skill Depth &amp; Toolchain (Weight: 35%)</span>
                <span className="text-[#5c4ad1] font-mono">{skillScore}%</span>
              </div>
              <div className="w-full bg-[#f8f7f4] rounded-full h-2 overflow-hidden border border-black/5">
                <div
                  className="bg-[#1a1a1c] h-2 rounded-full transition-all duration-500"
                  style={{ width: `${skillScore}%` }}
                />
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#1a1a1c]">3. Internship Search &amp; Outreach Pipeline (Weight: 20%)</span>
                <span className="text-emerald-700 font-mono">{applicationScore}%</span>
              </div>
              <div className="w-full bg-[#f8f7f4] rounded-full h-2 overflow-hidden border border-black/5">
                <div
                  className="bg-emerald-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${applicationScore}%` }}
                />
              </div>
            </div>
          </div>

          {/* Tips block */}
          <div className="p-4 rounded-xl bg-[#f8f7f4] border border-[rgba(26,26,28,0.08)] text-xs text-[#1a1a1c] flex items-start space-x-2.5">
            <Sparkles className="w-4 h-4 text-[#5c4ad1] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#1a1a1c]">Next Best Action: </strong>
              Completing the capstone project in Phase 2 and applying to 2 more internships will push your readiness score past{' '}
              <span className="text-emerald-700 font-bold">75%</span>, unlocking verified mentor endorsement badges.
            </p>
          </div>
        </div>

        {/* Right: Weekly Study Streak Calendar */}
        <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl p-6 shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#1a1a1c] flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>Streak Tracker</span>
              </h3>
              <span className="text-xs text-amber-800 font-bold font-mono">{profile.streakDays} Days</span>
            </div>
            <p className="text-xs text-[#66666e]">
              Consistency beats intensity. Log at least 1 hour daily to maintain streak.
            </p>
          </div>

          {/* 7 Day visual dots */}
          <div className="grid grid-cols-7 gap-2 py-3">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
              const isFilled = idx < 6; // Active streak days
              const isToday = idx === 6;

              return (
                <div key={day} className="text-center space-y-1.5">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center mx-auto text-xs font-bold transition-all ${
                      isFilled
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : isToday
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 ring-2 ring-emerald-500/40'
                        : 'bg-[#f8f7f4] text-[#66666e] border border-black/5'
                    }`}
                  >
                    {isFilled ? '✓' : isToday ? '★' : '•'}
                  </div>
                  <span className="font-mono-tag text-[9px] text-[#66666e] block">{day}</span>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setShowLogModal(true)}
            className="btn-solid-editorial w-full py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Check In Today&apos;s Hours</span>
          </button>
        </div>
      </div>

      {/* Skill Mastery Grid */}
      <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#1a1a1c]">Current Skill Mastery Matrix</h3>
            <p className="text-xs text-[#66666e]">
              Verified skills added from your credentials and current branch coursework
            </p>
          </div>
          <span className="font-mono-tag text-xs text-[#66666e]">{profile.currentSkills.length} Total</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {profile.currentSkills.map(skill => (
            <div
              key={skill.name}
              className="p-3 rounded-xl bg-[#f8f7f4] border border-[rgba(26,26,28,0.08)] flex flex-col justify-between space-y-2 hover:border-[#5c4ad1]/40 transition-all"
            >
              <div>
                <span className="text-xs font-bold text-[#1a1a1c] block truncate">
                  {skill.name}
                </span>
                <span className="font-mono-tag text-[10px] text-[#5c4ad1] font-semibold">{skill.level}</span>
              </div>
              <div className="w-full bg-black/5 rounded-full h-1 overflow-hidden">
                <div
                  className="bg-[#5c4ad1] h-1 rounded-full"
                  style={{
                    width:
                      skill.level === 'Advanced'
                        ? '100%'
                        : skill.level === 'Intermediate'
                        ? '65%'
                        : '35%'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievement Badges Showcase */}
      <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-serif text-xl font-semibold text-[#1a1a1c] flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Career Milestones &amp; Badges</span>
            </h3>
            <p className="text-xs text-[#66666e]">
              Unlocked as you complete roadmap phases, connect with mentors, and apply to roles
            </p>
          </div>
          <span className="font-mono-tag text-xs text-amber-800 font-bold">
            {badges.filter(b => b.unlocked).length} / {badges.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map(badge => (
            <div
              key={badge.id}
              className={`p-4 rounded-xl border transition-all flex items-start space-x-3.5 ${
                badge.unlocked
                  ? 'bg-[#f8f7f4] border-[rgba(26,26,28,0.08)] shadow-xs'
                  : 'bg-white border-[rgba(26,26,28,0.04)] opacity-50'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                  badge.unlocked
                    ? 'bg-amber-100 text-amber-800 border-amber-200 shadow-xs'
                    : 'bg-[#f8f7f4] text-[#66666e] border-black/5'
                }`}
              >
                <Award className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-sm font-bold text-[#1a1a1c] truncate">{badge.title}</h4>
                  {badge.unlocked && (
                    <span className="font-mono-tag text-[9px] text-emerald-700 font-bold">✓ Unlocked</span>
                  )}
                </div>
                <p className="text-[11px] text-[#66666e] leading-relaxed">{badge.description}</p>
                {!badge.unlocked && (
                  <div className="pt-1.5">
                    <div className="w-full bg-black/5 rounded-full h-1 overflow-hidden">
                      <div
                        className="bg-[#5c4ad1] h-1 rounded-full"
                        style={{ width: `${badge.progressPercent}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LOG STUDY HOURS MODAL - Variation 3 */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl w-full max-w-md shadow-xl p-6 space-y-5">
            <div className="flex items-center space-x-2 text-[#1a1a1c]">
              <Flame className="w-5 h-5 text-amber-500" />
              <h3 className="font-serif text-xl font-bold text-[#1a1a1c]">Log Today&apos;s Study Session</h3>
            </div>

            <form onSubmit={handleConfirmLog} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                  Hours Studied Today
                </label>
                <input
                  type="number"
                  min={1}
                  max={16}
                  value={logHours}
                  onChange={e => setLogHours(parseInt(e.target.value) || 1)}
                  className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-sm text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                  What did you work on? (Optional)
                </label>
                <input
                  type="text"
                  value={logNote}
                  onChange={e => setLogNote(e.target.value)}
                  placeholder="e.g., PyTorch dataset implementation & 2 LeetCode mediums"
                  className="w-full bg-[#f8f7f4] border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="btn-outline-editorial px-3 py-1.5 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-solid-editorial px-4 py-2 text-xs font-semibold shadow-sm"
                >
                  Log &amp; Extend Streak 🔥
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
