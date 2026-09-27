import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Calendar, 
  Star, 
  MessageSquare, 
  Sparkles, 
  Video, 
  ExternalLink, 
  Check, 
  Clock, 
  Award,
  ChevronRight,
  GraduationCap,
  Bot
} from 'lucide-react';
import { NetworkConnection, StudentProfile, MentorshipSession, StudyCircle } from '../types';
import { triggerConfetti } from '../services/api';

interface NetworkingViewProps {
  connections: NetworkConnection[];
  studyCircles: StudyCircle[];
  sessions: MentorshipSession[];
  profile: StudentProfile;
  onOpenBookingModal: (mentor: NetworkConnection) => void;
  onToggleConnect: (connectionId: string) => void;
  onToggleJoinCircle: (circleId: string) => void;
}

export const NetworkingView: React.FC<NetworkingViewProps> = ({
  connections,
  studyCircles,
  sessions,
  profile,
  onOpenBookingModal,
  onToggleConnect,
  onToggleJoinCircle
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'mentors' | 'alumni' | 'peers' | 'recruiters' | 'sessions'>('mentors');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter connections by tab and search
  const filteredConnections = connections.filter(conn => {
    let matchType = false;
    if (activeSubTab === 'mentors') matchType = conn.type === 'Mentor';
    else if (activeSubTab === 'alumni') matchType = conn.type === 'Alumni';
    else if (activeSubTab === 'peers') matchType = conn.type === 'Peer';
    else if (activeSubTab === 'recruiters') matchType = conn.type === 'Recruiter';

    if (!matchType) return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      conn.name.toLowerCase().includes(q) ||
      conn.company.toLowerCase().includes(q) ||
      conn.title.toLowerCase().includes(q) ||
      (conn.branchBackground && conn.branchBackground.toLowerCase().includes(q)) ||
      conn.skills.some(s => s.toLowerCase().includes(q))
    );
  });

  const mentorCount = connections.filter(c => c.type === 'Mentor').length;
  const alumniCount = connections.filter(c => c.type === 'Alumni').length;
  const connectedCount = connections.filter(c => c.isConnected).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] min-h-[calc(100vh-80px)] border-t border-[rgba(26,26,28,0.08)]">
      {/* ============================================================== */}
      {/* LEFT COLUMN: THE FEED */}
      {/* ============================================================== */}
      <div className="p-6 sm:p-10 lg:p-12 overflow-y-auto lg:border-r border-[rgba(26,26,28,0.08)] space-y-8">
        {/* Editorial Hero */}
        <div className="hero space-y-3">
          <div className="font-mono-tag text-[#5c4ad1] font-semibold tracking-wider">
            Tailored for {profile.course} {profile.branch}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] text-[#1a1a1c] tracking-tight">
            Mentors &amp; Alumni
          </h1>
          <p className="text-base text-[#66666e] max-w-2xl leading-relaxed">
            Connect with industry veterans for mock interviews and resume reviews. Find peers who share your journey and bridge the gap between academia and industry.
          </p>
        </div>

        {/* Nav Pills from Variation 3 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center bg-black/[0.04] p-1 rounded-full border border-black/[0.04] overflow-x-auto scrollbar-none w-fit">
            <button
              onClick={() => setActiveSubTab('mentors')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeSubTab === 'mentors'
                  ? 'bg-white text-[#1a1a1c] shadow-sm'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              Mentors ({mentorCount})
            </button>
            <button
              onClick={() => setActiveSubTab('alumni')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeSubTab === 'alumni'
                  ? 'bg-white text-[#1a1a1c] shadow-sm'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              Alumni ({alumniCount})
            </button>
            <button
              onClick={() => setActiveSubTab('peers')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeSubTab === 'peers'
                  ? 'bg-white text-[#1a1a1c] shadow-sm'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              Peer Circles ({studyCircles.length})
            </button>
            <button
              onClick={() => setActiveSubTab('recruiters')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeSubTab === 'recruiters'
                  ? 'bg-white text-[#1a1a1c] shadow-sm'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              Recruiters
            </button>
            <button
              onClick={() => setActiveSubTab('sessions')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                activeSubTab === 'sessions'
                  ? 'bg-white text-[#1a1a1c] shadow-sm'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              Sessions ({sessions.length})
            </button>
          </div>

          {/* Search bar */}
          {activeSubTab !== 'peers' && activeSubTab !== 'sessions' && (
            <div className="relative min-w-[200px] sm:min-w-[240px]">
              <Search className="w-4 h-4 text-[#66666e] absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by name, role, company..."
                className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-full pl-9 pr-4 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1] transition-colors"
              />
            </div>
          )}
        </div>

        {/* ============================================================== */}
        {/* SUBTAB VIEWS */}
        {/* ============================================================== */}
        {activeSubTab === 'peers' ? (
          /* PEER CIRCLES VIEW */
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#1a1a1c]">Student Study Circles &amp; Cohorts</h3>
                <p className="text-xs text-[#66666e]">Group practice sessions with peers pursuing similar roles</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {studyCircles.map(circle => (
                <div
                  key={circle.id}
                  className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-4 hover:border-[#5c4ad1]/40 transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tag px-2.5 py-0.5 rounded-full bg-indigo-50 text-[#5c4ad1] font-bold border border-indigo-100">
                        {circle.membersCount} Members
                      </span>
                      <span className="text-xs text-[#66666e] font-medium">
                        {circle.meetingFrequency}
                      </span>
                    </div>

                    <h4 className="font-serif text-xl font-bold text-[#1a1a1c]">{circle.name}</h4>
                    <p className="text-xs text-[#5c4ad1] font-semibold">{circle.topic}</p>
                    <p className="text-xs text-[#66666e] leading-relaxed">{circle.focusArea}</p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {circle.tags.map(tag => (
                        <span
                          key={tag}
                          className="font-mono-tag text-[10px] px-2 py-0.5 rounded bg-[#f8f7f4] text-[#66666e] border border-black/5"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[rgba(26,26,28,0.06)] flex items-center justify-between">
                    <span className="text-[11px] text-[#66666e]">Lead: {circle.lead}</span>
                    <button
                      onClick={() => {
                        onToggleJoinCircle(circle.id);
                        triggerConfetti();
                      }}
                      className={`btn-simple px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                        circle.isJoined
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                          : 'btn-solid-editorial'
                      }`}
                    >
                      {circle.isJoined ? '✓ Joined Circle' : 'Join Circle'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeSubTab === 'sessions' ? (
          /* BOOKED SESSIONS VIEW */
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#1a1a1c]">Scheduled Mentorship Sessions</h3>
                <p className="text-xs text-[#66666e]">Confirmed 1-on-1 consultations and Google Meet calendar links</p>
              </div>
            </div>

            {sessions.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-2xl border border-[rgba(26,26,28,0.08)]">
                <Calendar className="w-10 h-10 text-[#66666e]/40 mx-auto mb-3" />
                <h4 className="font-serif text-xl font-bold text-[#1a1a1c]">No Sessions Booked Yet</h4>
                <p className="text-xs text-[#66666e] mt-1 max-w-sm mx-auto leading-relaxed">
                  Browse industry mentors from Google, NVIDIA, Stripe, and Microsoft to schedule your first 1-on-1 resume review or mock interview.
                </p>
                <button
                  onClick={() => setActiveSubTab('mentors')}
                  className="mt-4 btn-solid-editorial px-5 py-2.5 text-xs font-semibold rounded-lg inline-block"
                >
                  Browse Available Mentors
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sessions.map(sess => (
                  <div
                    key={sess.id}
                    className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl p-6 space-y-4 shadow-sm hover:border-[#5c4ad1]/40 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={sess.mentorAvatar}
                          alt={sess.mentorName}
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-black/5"
                        />
                        <div>
                          <h4 className="font-serif text-lg font-bold text-[#1a1a1c]">{sess.mentorName}</h4>
                          <p className="text-xs text-[#66666e]">
                            {sess.mentorRole} at{' '}
                            <span className="text-[#5c4ad1] font-semibold">{sess.mentorCompany}</span>
                          </p>
                        </div>
                      </div>

                      <span
                        className={`font-mono-tag text-[10px] px-2.5 py-0.5 rounded-full border ${
                          sess.status === 'Upcoming'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {sess.status}
                      </span>
                    </div>

                    <div className="p-3 bg-[#f8f7f4] rounded-xl border border-[rgba(26,26,28,0.06)] space-y-2 text-xs">
                      <div className="flex items-center justify-between text-[#1a1a1c]">
                        <span className="font-semibold">Focus: {sess.topic}</span>
                        <span className="text-[#5c4ad1] flex items-center gap-1 font-mono-tag text-[10px]">
                          <Clock className="w-3 h-3" />
                          {sess.date}
                        </span>
                      </div>
                      {sess.studentNotes && (
                        <p className="text-[#66666e] text-[11px] italic border-t border-black/5 pt-1.5">
                          &quot;{sess.studentNotes}&quot;
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <a
                        href={sess.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-solid-editorial flex items-center space-x-1.5 px-4 py-2 text-xs font-semibold rounded-lg"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Join Google Meet</span>
                      </a>
                      <span className="font-mono-tag text-[#66666e] text-[10px]">45 Min Session</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* MENTOR / ALUMNI LIST VIEW - Variation 3 Layout */
          <div className="mentor-list flex flex-col gap-8">
            {filteredConnections.map(conn => (
              <div
                key={conn.id}
                className="mentor-item-card grid grid-cols-1 sm:grid-cols-[80px_1fr_180px] gap-6 pb-8 border-b border-[rgba(26,26,28,0.08)] items-start"
              >
                {/* 1. Grayscale Avatar with Hover Color Transition */}
                <div className="flex sm:block justify-center">
                  <img
                    src={conn.avatar}
                    alt={conn.name}
                    className="m-avatar-editorial w-20 h-20 rounded-full object-cover shadow-sm ring-1 ring-black/10"
                  />
                </div>

                {/* 2. Content */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="font-serif text-2xl lg:text-[1.75rem] font-semibold text-[#1a1a1c]">
                      {conn.name}
                    </h3>
                    {conn.type === 'Alumni' && (
                      <span className="font-mono-tag text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Alumni ({conn.gradYear || 2023})
                      </span>
                    )}
                    <span className="font-mono-tag text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-[#5c4ad1] border border-indigo-100">
                      {conn.matchScore}% Match
                    </span>
                  </div>

                  <span className="font-semibold text-sm text-[#5c4ad1] block">
                    {conn.company} — {conn.title}
                  </span>

                  <p className="text-sm text-[#66666e] leading-relaxed">
                    {conn.bio}
                  </p>

                  {/* Variation 3 Match Analysis Box */}
                  <div className="text-xs bg-white p-3.5 border border-[rgba(26,26,28,0.08)] rounded-xl shadow-xs space-y-1">
                    <div className="flex items-center space-x-1.5">
                      <span className="font-mono-tag text-emerald-700 font-bold">
                        Match Analysis:
                      </span>
                      <span className="text-xs text-[#1a1a1c] font-medium">
                        {conn.matchReason}
                      </span>
                    </div>
                    {conn.branchBackground && (
                      <p className="text-[11px] text-[#66666e] flex items-center gap-1 pt-1 border-t border-black/[0.04]">
                        <GraduationCap className="w-3.5 h-3.5 text-[#5c4ad1]" />
                        <span>Background: {conn.branchBackground}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* 3. Action Buttons */}
                <div className="flex flex-col gap-2.5 justify-center sm:pt-2">
                  <button
                    onClick={() => onOpenBookingModal(conn)}
                    className="btn-solid-editorial py-2.5 px-4 text-xs font-semibold rounded-lg shadow-sm"
                  >
                    Book Session
                  </button>

                  <button
                    onClick={() => {
                      onToggleConnect(conn.id);
                      if (!conn.isConnected) triggerConfetti();
                    }}
                    className={`btn-outline-editorial py-2.5 px-4 text-xs font-semibold rounded-lg ${
                      conn.isConnected ? 'bg-black/[0.04] text-emerald-700 border-emerald-500' : ''
                    }`}
                  >
                    {conn.isConnected ? '✓ Connected' : 'Connect'}
                  </button>
                </div>
              </div>
            ))}

            {filteredConnections.length === 0 && (
              <div className="p-12 text-center bg-white rounded-2xl border border-[rgba(26,26,28,0.08)]">
                <Users className="w-10 h-10 text-[#66666e]/40 mx-auto mb-3" />
                <h4 className="font-serif text-xl font-bold text-[#1a1a1c]">No matches found</h4>
                <p className="text-xs text-[#66666e] mt-1">
                  Try adjusting your search terms or switch tabs to see other recommendations.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ============================================================== */}
      {/* RIGHT COLUMN: SUMMARY PANEL (VARIATION 3 SPEC) */}
      {/* ============================================================== */}
      <aside className="summary-panel p-6 sm:p-8 lg:p-10 bg-white overflow-y-auto space-y-8">
        {/* Block 1: Network Stats */}
        <div className="summary-block space-y-4">
          <h4 className="font-serif text-2xl font-semibold text-[#1a1a1c] border-b border-[rgba(26,26,28,0.08)] pb-2">
            Network Stats
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 border border-[rgba(26,26,28,0.08)] rounded-xl bg-[#f8f7f4]">
              <span className="font-serif text-3xl font-bold text-[#1a1a1c] block">
                {String(mentorCount + alumniCount).padStart(2, '0')}
              </span>
              <span className="font-mono-tag text-[10px] text-[#66666e]">Guides</span>
            </div>
            <div className="p-4 border border-[rgba(26,26,28,0.08)] rounded-xl bg-[#f8f7f4]">
              <span className="font-serif text-3xl font-bold text-[#5c4ad1] block">
                {String(studyCircles.length).padStart(2, '0')}
              </span>
              <span className="font-mono-tag text-[10px] text-[#66666e]">Circles</span>
            </div>
          </div>
        </div>

        {/* Block 2: Your Activity */}
        <div className="summary-block space-y-4">
          <h4 className="font-serif text-2xl font-semibold text-[#1a1a1c] border-b border-[rgba(26,26,28,0.08)] pb-2">
            Your Activity
          </h4>

          <div className="space-y-2">
            <div className="font-mono-tag text-[#66666e] text-[10px]">Progress to goal</div>
            <div className="h-2 bg-[#eee] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#5c4ad1] rounded-full transition-all duration-700" 
                style={{ width: `${profile.streakDays > 0 ? Math.min(100, profile.streakDays * 12) : 25}%` }}
              />
            </div>
            <div className="font-mono-tag text-right text-[#1a1a1c] text-[10px]">
              {profile.streakDays > 0 ? Math.min(100, profile.streakDays * 12) : 25}.0% Complete
            </div>
          </div>

          <div className="p-4 border border-[#5c4ad1]/30 rounded-xl bg-[#5c4ad1]/[0.03] flex items-center justify-between">
            <div>
              <span className="font-serif text-2xl font-bold text-[#1a1a1c] block">
                {String(sessions.length).padStart(2, '0')}
              </span>
              <span className="font-mono-tag text-[10px] text-[#66666e]">Pending Sessions</span>
            </div>
            <button
              onClick={() => setActiveSubTab('sessions')}
              className="text-xs text-[#5c4ad1] font-semibold hover:underline flex items-center gap-1"
            >
              <span>View</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Block 3: AI Mentor (Variation 3 dark card) */}
        <div className="summary-block space-y-4">
          <h4 className="font-serif text-2xl font-semibold text-[#1a1a1c] border-b border-[rgba(26,26,28,0.08)] pb-2">
            AI Mentor
          </h4>
          <div className="bg-[#1a1a1c] text-white p-5 rounded-2xl shadow-md space-y-3">
            <div className="font-mono-tag text-slate-400 text-[10px] flex items-center justify-between">
              <span>Career Intelligence</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <p className="text-xs text-slate-200 leading-relaxed font-serif italic text-[15px]">
              &quot;Based on your {profile.streakDays}-day streak, your project deliverables, and your {profile.targetRole} roadmap, you&apos;re ready for a mock interview with a senior mentor.&quot;
            </p>
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">{profile.branch}</span>
              <span className="text-emerald-400 font-mono-tag">Interview Ready</span>
            </div>
          </div>
        </div>

        {/* Block 4: Quick Connections Count */}
        <div className="p-4 border border-[rgba(26,26,28,0.08)] rounded-xl bg-[#f8f7f4] flex items-center justify-between text-xs">
          <span className="text-[#66666e]">Connected with Alumni:</span>
          <span className="font-bold text-[#1a1a1c]">{connectedCount} Engineers</span>
        </div>
      </aside>
    </div>
  );
};
