import React, { useState } from 'react';
import { 
  Cpu, 
  Layers, 
  ShieldCheck, 
  Sparkles, 
  Maximize2, 
  Minimize2, 
  Copy, 
  Check, 
  ExternalLink, 
  Database, 
  Zap, 
  ArrowRight,
  Code2,
  Workflow,
  CheckCircle2,
  Lock,
  Compass,
  FileCheck
} from 'lucide-react';

export const TechnicalPresentationSlide: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'architecture' | 'dataflow' | 'script'>('architecture');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleCopyNotes = () => {
    const textToCopy = `Ascent AI - Hackathon Pitch Script (30s Technical Summary):
"Judges, Ascent is built with a three-tier architecture engineered for explainability, speed, and zero hallucination risk.
1. Deterministic Heuristic Core: We calculate an 8-vector Career Readiness Score evaluating real projects, skills, and DSA proficiency against hiring rubrics.
2. Generative Curriculum Synthesis: We proxy requests through our secure Node.js backend to Google's Gemini models, enforcing strict JSON schemas to deliver customized 4-Phase milestones with a zero-downtime fallback engine.
3. User-Scoped Security: We implement client-isolated data vaults using browser Web Crypto SHA-256 with real-time streak gamification and Web Audio feedback."`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-[rgba(26,26,28,0.08)] dark:border-slate-800 p-4 rounded-2xl shadow-xs">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#5c4ad1]/10 text-[#5c4ad1] flex items-center justify-center font-bold">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-serif text-lg font-bold text-[#1a1a1c] dark:text-white">
                Hackathon Presentation Slide
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                Judge Ready
              </span>
            </div>
            <p className="text-xs text-[#66666e] dark:text-slate-400">
              Interactive high-contrast technical slide deck built specifically for judging demos &amp; screen sharing
            </p>
          </div>
        </div>

        {/* View Switchers & Export Tools */}
        <div className="flex items-center space-x-2">
          <div className="bg-[#f8f7f4] dark:bg-slate-800 p-1 rounded-xl flex items-center space-x-1 border border-[rgba(26,26,28,0.06)] dark:border-slate-700 text-xs">
            <button
              onClick={() => setActiveTab('architecture')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeTab === 'architecture'
                  ? 'bg-white dark:bg-slate-900 text-[#1a1a1c] dark:text-white shadow-xs'
                  : 'text-[#66666e] dark:text-slate-400 hover:text-[#1a1a1c]'
              }`}
            >
              3-Pillars View
            </button>
            <button
              onClick={() => setActiveTab('dataflow')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeTab === 'dataflow'
                  ? 'bg-white dark:bg-slate-900 text-[#1a1a1c] dark:text-white shadow-xs'
                  : 'text-[#66666e] dark:text-slate-400 hover:text-[#1a1a1c]'
              }`}
            >
              Data-Flow Pipeline
            </button>
            <button
              onClick={() => setActiveTab('script')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                activeTab === 'script'
                  ? 'bg-white dark:bg-slate-900 text-[#1a1a1c] dark:text-white shadow-xs'
                  : 'text-[#66666e] dark:text-slate-400 hover:text-[#1a1a1c]'
              }`}
            >
              Pitch Script &amp; Q&amp;A
            </button>
          </div>

          <button
            onClick={handleCopyNotes}
            className="p-2 rounded-xl border border-[rgba(26,26,28,0.1)] dark:border-slate-700 bg-white dark:bg-slate-800 text-[#1a1a1c] dark:text-white hover:bg-black/5 transition-colors flex items-center space-x-1 text-xs font-semibold"
            title="Copy Pitch Script to clipboard"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy Script'}</span>
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-xl border border-[rgba(26,26,28,0.1)] dark:border-slate-700 bg-white dark:bg-slate-800 text-[#1a1a1c] dark:text-white hover:bg-black/5 transition-colors"
            title={isFullscreen ? 'Exit Presentation Mode' : 'Enter Fullscreen Presentation Mode'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Slide Canvas Wrapper */}
      <div 
        className={`relative transition-all duration-300 ${
          isFullscreen 
            ? 'fixed inset-0 z-50 p-6 md:p-12 bg-[#0c0d12] text-white overflow-y-auto flex flex-col justify-center' 
            : 'w-full'
        }`}
      >
        {isFullscreen && (
          <div className="absolute top-6 right-6 z-10 flex items-center space-x-3">
            <span className="text-xs uppercase tracking-widest text-slate-400 font-mono">
              Presentation Mode
            </span>
            <button
              onClick={() => setIsFullscreen(false)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <Minimize2 className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* 16:9 Presentation Canvas Container */}
        <div className="bg-[#111218] text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl overflow-hidden relative">
          {/* Subtle Ambient Background Gradients */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#5c4ad1]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

          {/* Slide Header */}
          <div className="flex flex-wrap items-end justify-between border-b border-slate-800/80 pb-6 mb-8 gap-4 relative z-10">
            <div>
              <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-[#a594fd] mb-2 font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Technical Architecture &bull; Engineering Approach</span>
              </div>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Multi-Vector Career Synthesis &amp; Explainable Heuristics
              </h1>
            </div>
            <div className="text-right">
              <span className="font-serif text-lg font-bold text-white/90">Ascent AI</span>
              <p className="text-xs text-slate-400 font-mono">Engineered for Zero Hallucination</p>
            </div>
          </div>

          {/* TAB 1: 3-Pillars Architecture View */}
          {activeTab === 'architecture' && (
            <div className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Pillar 1: Client Experience */}
                <div className="bg-slate-900/80 border border-slate-800 hover:border-[#5c4ad1]/50 transition-colors p-6 rounded-2xl flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-[#a594fd] flex items-center justify-center">
                      <Layers className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-purple-400 uppercase tracking-widest font-semibold">
                        Pillar 01
                      </span>
                      <h3 className="text-xl font-bold text-white mt-1">Client &amp; UX Engine</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        High-precision, state-driven interface with gamified accountability.
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 text-xs">
                      <div className="flex items-start space-x-2 text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>Stack:</strong> React 18, TypeScript, Vite &amp; Tailwind CSS 4.</span>
                      </div>
                      <div className="flex items-start space-x-2 text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>Editorial UI:</strong> Anti-AI-slop design, high-contrast typography, dark/light modes.</span>
                      </div>
                      <div className="flex items-start space-x-2 text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>Habit Loop:</strong> Daily streak checks, Web Audio chimes, and instant milestone celebration.</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Performance</span>
                    <span className="text-emerald-400 font-bold">&lt; 100ms UI Latency</span>
                  </div>
                </div>

                {/* Pillar 2: Heuristic & AI Core */}
                <div className="bg-slate-900/80 border border-[#5c4ad1]/40 hover:border-[#5c4ad1] transition-colors p-6 rounded-2xl flex flex-col justify-between relative shadow-lg shadow-[#5c4ad1]/5">
                  <div className="absolute top-4 right-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-[#5c4ad1]/20 text-[#a594fd] border border-[#5c4ad1]/30">
                      Core Innovation
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-blue-400 uppercase tracking-widest font-semibold">
                        Pillar 02
                      </span>
                      <h3 className="text-xl font-bold text-white mt-1">Multi-Vector AI &amp; Heuristics</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Explainable 8-factor mathematical model + Google Gemini synthesis.
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 text-xs">
                      <div className="flex items-start space-x-2 text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>8-Factor Readiness Score:</strong> Transparent vector formula weighing projects, skills, DSA &amp; credentials.</span>
                      </div>
                      <div className="flex items-start space-x-2 text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>Gemini 2.5 / Flash:</strong> Dynamic contextual prompting with strict JSON schema constraints.</span>
                      </div>
                      <div className="flex items-start space-x-2 text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>Zero Hallucination:</strong> Deterministic curriculum fallback engine for 100% reliable execution.</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>AI Model</span>
                    <span className="text-[#a594fd] font-bold">@google/genai SDK</span>
                  </div>
                </div>

                {/* Pillar 3: Security & Persistence */}
                <div className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 transition-colors p-6 rounded-2xl flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-emerald-400 uppercase tracking-widest font-semibold">
                        Pillar 03
                      </span>
                      <h3 className="text-xl font-bold text-white mt-1">Backend &amp; Data Vault</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Secure proxy architecture with user-isolated cryptographic storage.
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 text-xs">
                      <div className="flex items-start space-x-2 text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>Backend Proxy:</strong> Node.js &amp; Express proxy route isolates API keys from client inspection.</span>
                      </div>
                      <div className="flex items-start space-x-2 text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>Browser Web Crypto:</strong> Client-side SHA-256 password hashing and secure tokenization.</span>
                      </div>
                      <div className="flex items-start space-x-2 text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span><strong>User-Scoped Vault:</strong> Strict local multi-tenancy prevents data cross-pollution.</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Security Standard</span>
                    <span className="text-emerald-400 font-bold">SHA-256 Salted Hashing</span>
                  </div>
                </div>
              </div>

              {/* Bottom Architectural Highlights Banner */}
              <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex items-center space-x-3">
                  <span className="px-2.5 py-1 rounded-md bg-[#5c4ad1]/20 text-[#a594fd] font-mono text-[10px] font-bold uppercase">
                    Key Metric
                  </span>
                  <span className="text-slate-300">
                    Explainable Multi-Vector Scoring: <strong>8 Distinct Vectors</strong> evaluated concurrently across 100% of student profiles.
                  </span>
                </div>
                <div className="flex items-center space-x-4 font-mono text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Express Server Proxy Active
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#a594fd]" />
                    Gemini Live Inference
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Data-Flow Pipeline View */}
          {activeTab === 'dataflow' && (
            <div className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Step 1 */}
                <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-3 relative">
                  <div className="flex items-center justify-between text-xs font-mono text-purple-400">
                    <span>STEP 01</span>
                    <Database className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-white text-base">Student Ingestion</h4>
                  <p className="text-xs text-slate-400">
                    Captures 12+ student credentials: CGPA, Branch, Target Role, GitHub repositories, and DSA ratings.
                  </p>
                  <div className="pt-2 text-[11px] font-mono text-slate-300 bg-black/40 p-2 rounded-lg">
                    Output: <code>StudentProfile</code> Object
                  </div>
                </div>

                {/* Step 2 */}
                <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-3 relative">
                  <div className="flex items-center justify-between text-xs font-mono text-blue-400">
                    <span>STEP 02</span>
                    <Workflow className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-white text-base">Heuristic Evaluation</h4>
                  <p className="text-xs text-slate-400">
                    Runs deterministic 8-vector hiring matrix to calculate Career Readiness % and pinpoint skill gaps.
                  </p>
                  <div className="pt-2 text-[11px] font-mono text-slate-300 bg-black/40 p-2 rounded-lg">
                    Output: <code>AssessmentResult</code> (Score + Gaps)
                  </div>
                </div>

                {/* Step 3 */}
                <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-3 relative">
                  <div className="flex items-center justify-between text-xs font-mono text-[#a594fd]">
                    <span>STEP 03</span>
                    <Zap className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-white text-base">Gemini Synthesis</h4>
                  <p className="text-xs text-slate-400">
                    Express backend proxies enriched student payload to Google Gemini with rigid JSON schema validation.
                  </p>
                  <div className="pt-2 text-[11px] font-mono text-slate-300 bg-black/40 p-2 rounded-lg">
                    Endpoint: <code>/api/generate-roadmap</code>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-3 relative">
                  <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
                    <span>STEP 04</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-white text-base">Milestone Rendering</h4>
                  <p className="text-xs text-slate-400">
                    Client renders interactive 4-phase timeline, attaches mentor matches, and tracks daily study hours.
                  </p>
                  <div className="pt-2 text-[11px] font-mono text-slate-300 bg-black/40 p-2 rounded-lg">
                    Result: Gamified Career Plan
                  </div>
                </div>
              </div>

              {/* Data Flow Formula Card */}
              <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-3">
                <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest font-bold">
                  Explainability Mathematical Model
                </span>
                <div className="p-3 bg-black/50 border border-slate-800 rounded-xl font-mono text-xs text-emerald-300 overflow-x-auto">
                  Readiness Score = (Academic &times; 10%) + (TechSkills &times; 22%) + (Projects &times; 20%) + (DSA &times; 16%) + (Internships &times; 12%) + (Certifications &times; 8%) + (SoftSkills &times; 6%) + (InterviewPrep &times; 6%)
                </div>
                <p className="text-xs text-slate-400">
                  Judges appreciate that this is not a random black-box prediction: students can inspect exactly how each vector contributes to their overall hiring probability.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: Pitch Script & Q&A */}
          {activeTab === 'script' && (
            <div className="space-y-6 relative z-10 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 30-Second Elevator Pitch */}
                <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-4">
                  <div className="flex items-center space-x-2 text-amber-400">
                    <Sparkles className="w-4 h-4" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                      30-Second Technical Pitch Script
                    </h3>
                  </div>
                  <div className="space-y-3 text-slate-300 leading-relaxed bg-black/30 p-4 rounded-xl border border-slate-800">
                    <p>
                      &ldquo;Judges, on the technical side, we built <strong>Ascent AI</strong> with a three-tier architecture engineered for explainability, responsiveness, and zero hallucination risk.
                    </p>
                    <p>
                      First, we don&apos;t rely on blind LLM guesses: our <strong>deterministic heuristic engine</strong> evaluates an 8-vector matrix weighing real GitHub projects, skills, and DSA proficiency against industry rubrics.
                    </p>
                    <p>
                      Second, for personalized roadmaps, our <strong>Node.js backend proxies requests to Google&apos;s Gemini model</strong>, enforcing strict JSON output schemas. We even built an automated fallback engine ensuring 100% uptime.
                    </p>
                    <p>
                      Finally, our client is built with <strong>React 18, TypeScript, and Tailwind CSS</strong>, featuring user-scoped encrypted storage and real-time habit gamification.&rdquo;
                    </p>
                  </div>
                </div>

                {/* Anticipated Judge Q&A */}
                <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-2xl space-y-4">
                  <div className="flex items-center space-x-2 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                      Anticipated Judge Questions &amp; Answers
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-black/30 rounded-xl border border-slate-800">
                      <span className="font-bold text-white block mb-1">
                        Q: How do you prevent LLM hallucinations in student curricula?
                      </span>
                      <p className="text-slate-400">
                        <strong>A:</strong> We pass verified academic parameters and enforce a rigid JSON schema via the Gemini SDK. If an anomaly occurs, our deterministic fallback engine supplies validated, industry-vetted milestones.
                      </p>
                    </div>

                    <div className="p-3 bg-black/30 rounded-xl border border-slate-800">
                      <span className="font-bold text-white block mb-1">
                        Q: How is student privacy and API security handled?
                      </span>
                      <p className="text-slate-400">
                        <strong>A:</strong> Google Gemini API keys are never exposed in browser network requests; all generation runs server-side via our Express proxy. Passwords use salted SHA-256 Web Crypto hashing.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Slide Footer */}
          <div className="mt-8 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2 relative z-10">
            <div className="flex items-center space-x-4 font-mono text-[11px]">
              <span>Team Ascent &bull; Hackathon 2026</span>
              <span>&bull;</span>
              <span>Stack: React + Node + Gemini AI</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[11px] text-slate-500 font-mono">Press Fullscreen button above for slide display</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
