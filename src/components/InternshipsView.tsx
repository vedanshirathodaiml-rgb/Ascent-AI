import React, { useState } from 'react';
import { 
  Briefcase, 
  Search, 
  Building, 
  MapPin, 
  DollarSign, 
  Calendar, 
  CheckCircle, 
  Clock, 
  ExternalLink, 
  Bookmark, 
  Check, 
  Sparkles, 
  ChevronRight, 
  X,
  FileQuestion,
  Users
} from 'lucide-react';
import { InternshipOpportunity, StudentProfile, ApplicationStatus, NetworkConnection } from '../types';
import { triggerConfetti } from '../services/api';

interface InternshipsViewProps {
  internships: InternshipOpportunity[];
  profile: StudentProfile;
  mentors: NetworkConnection[];
  onUpdateInternshipStatus: (internshipId: string, status: ApplicationStatus) => void;
  onOpenBookingModal: (mentor: NetworkConnection) => void;
  onAskAI: (prompt: string) => void;
}

export const InternshipsView: React.FC<InternshipsViewProps> = ({
  internships,
  profile,
  mentors,
  onUpdateInternshipStatus,
  onOpenBookingModal,
  onAskAI
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInternshipForKit, setSelectedInternshipForKit] = useState<InternshipOpportunity | null>(null);

  const studentSkillNames = profile.currentSkills.map(s => s.name.toLowerCase());

  const filteredInternships = internships.filter(item => {
    if (statusFilter !== 'All' && item.status !== statusFilter) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.company.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.requiredSkills.some(s => s.toLowerCase().includes(q))
    );
  });

  const getMatchedSkills = (requiredSkills: string[]) => {
    const matched: string[] = [];
    const missing: string[] = [];

    requiredSkills.forEach(req => {
      const isPresent = studentSkillNames.some(
        s => s.includes(req.toLowerCase()) || req.toLowerCase().includes(s)
      );
      if (isPresent) matched.push(req);
      else missing.push(req);
    });

    return { matched, missing };
  };

  return (
    <div className="space-y-6 pb-12 max-w-7xl mx-auto">
      {/* Header Banner - Variation 3 Editorial */}
      <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="font-mono-tag text-[#5c4ad1] font-semibold tracking-wider block">
              Internship Matching Engine · Targeting: {profile.targetRole}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1a1a1c] tracking-tight leading-tight">
              Curated Internship Opportunities
            </h1>
            <p className="text-sm text-[#66666e] max-w-2xl leading-relaxed">
              Every opening is analyzed against your {profile.course} coursework and active skills. Track your applications from saved to offers!
            </p>
          </div>

          {/* Quick Pipeline Summary Stats */}
          <div className="flex items-center space-x-2 bg-[#f8f7f4] p-2.5 rounded-xl border border-[rgba(26,26,28,0.08)] shrink-0 text-xs">
            <div className="text-center px-3">
              <div className="font-serif text-2xl font-bold text-[#1a1a1c]">
                {internships.filter(i => i.status === 'Saved').length}
              </div>
              <div className="font-mono-tag text-[9px] text-[#66666e]">Saved</div>
            </div>
            <div className="h-6 w-[1px] bg-black/10" />
            <div className="text-center px-3">
              <div className="font-serif text-2xl font-bold text-[#5c4ad1]">
                {internships.filter(i => i.status === 'Applied').length}
              </div>
              <div className="font-mono-tag text-[9px] text-[#66666e]">Applied</div>
            </div>
            <div className="h-6 w-[1px] bg-black/10" />
            <div className="text-center px-3">
              <div className="font-serif text-2xl font-bold text-amber-700">
                {internships.filter(i => i.status === 'Interviewing').length}
              </div>
              <div className="font-mono-tag text-[9px] text-[#66666e]">Interview</div>
            </div>
            <div className="h-6 w-[1px] bg-black/10" />
            <div className="text-center px-3">
              <div className="font-serif text-2xl font-bold text-emerald-700">
                {internships.filter(i => i.status === 'Offered').length}
              </div>
              <div className="font-mono-tag text-[9px] text-[#66666e]">Offered 🎉</div>
            </div>
          </div>
        </div>
      </div>

      {/* Toolbar & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[rgba(26,26,28,0.08)] pb-4">
        {/* Status Filters - Variation 3 segmented pill container */}
        <div className="flex items-center bg-black/[0.04] p-1 rounded-full border border-black/[0.04] overflow-x-auto scrollbar-none w-fit">
          {['All', 'Saved', 'Applied', 'Interviewing', 'Offered'].map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                statusFilter === status
                  ? 'bg-white text-[#1a1a1c] shadow-xs'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-[#66666e] absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by company, role, or skill..."
            className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-full pl-9 pr-4 py-2 text-xs text-[#1a1a1c] placeholder-[#66666e]/60 focus:outline-none focus:border-[#5c4ad1] transition-colors"
          />
        </div>
      </div>

      {/* Internship Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredInternships.map(internship => {
          const { matched, missing } = getMatchedSkills(internship.requiredSkills);
          const matchPercent = Math.round(
            (matched.length / Math.max(1, internship.requiredSkills.length)) * 100
          );

          // Find mentors working at this company
          const companyMentors = mentors.filter(
            m => m.company.toLowerCase().includes(internship.company.toLowerCase())
          );

          return (
            <div
              key={internship.id}
              className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl p-6 flex flex-col justify-between shadow-xs hover:border-[#5c4ad1]/40 transition-all space-y-4"
            >
              <div className="space-y-3">
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start space-x-3.5">
                    <div className="w-12 h-12 rounded-xl bg-[#f8f7f4] border border-[rgba(26,26,28,0.08)] flex items-center justify-center p-2 shrink-0">
                      <Building className="w-6 h-6 text-[#5c4ad1]" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1a1a1c] hover:text-[#5c4ad1] cursor-pointer transition-colors">
                        {internship.title}
                      </h3>
                      <div className="flex items-center space-x-2 text-xs text-[#66666e] mt-0.5">
                        <span className="font-semibold text-[#5c4ad1]">{internship.company}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#66666e]" />
                          {internship.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span
                      className={`font-mono-tag text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                        matchPercent >= 80
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      {matchPercent}% Match
                    </span>
                  </div>
                </div>

                {/* Key Meta Row - Zero-Pill Quiet Inline Text */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#66666e] pt-1">
                  <span>💵 <strong className="text-[#1a1a1c] font-medium">{internship.stipend}</strong></span>
                  <span aria-hidden="true" className="text-black/20">·</span>
                  <span>⏱ <strong className="text-[#1a1a1c] font-medium">{internship.duration}</strong></span>
                  <span aria-hidden="true" className="text-black/20">·</span>
                  <span>📅 Deadline: <strong className="text-[#1a1a1c] font-medium">{internship.deadline}</strong></span>
                </div>

                {/* Description */}
                <p className="text-xs text-[#66666e] leading-relaxed line-clamp-2">
                  {internship.description}
                </p>

                {/* Dynamic Skill Match Breakdown */}
                <div className="p-3.5 rounded-xl bg-[#f8f7f4] border border-[rgba(26,26,28,0.06)] space-y-1.5">
                  <span className="font-mono-tag text-[10px] text-[#66666e] font-semibold block">
                    Skill Alignment with Your Profile:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {matched.map(skill => (
                      <span
                        key={skill}
                        className="font-mono-tag text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                    {missing.map(skill => (
                      <span
                        key={skill}
                        className="font-mono-tag text-[10px] px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 flex items-center gap-1"
                      >
                        + Learn: {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Company Mentors Available banner */}
                {companyMentors.length > 0 && (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs">
                    <span className="text-[#1a1a1c] flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#5c4ad1]" />
                      <span>{companyMentors[0].name} ({companyMentors[0].company}) is available on Ascent</span>
                    </span>
                    <button
                      onClick={() => onOpenBookingModal(companyMentors[0])}
                      className="text-xs text-[#5c4ad1] hover:underline font-bold"
                    >
                      Book Prep Chat →
                    </button>
                  </div>
                )}
              </div>

              {/* Action Buttons & Status Selector */}
              <div className="pt-3 border-t border-[rgba(26,26,28,0.08)] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-[#66666e]">Status:</span>
                  <select
                    value={internship.status}
                    onChange={e => {
                      const newStatus = e.target.value as ApplicationStatus;
                      onUpdateInternshipStatus(internship.id, newStatus);
                      if (newStatus === 'Offered') {
                        triggerConfetti();
                      }
                    }}
                    className={`text-xs font-semibold rounded-lg px-2.5 py-1 border focus:outline-none transition-colors ${
                      internship.status === 'Offered'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : internship.status === 'Interviewing'
                        ? 'bg-amber-50 text-amber-900 border-amber-300'
                        : internship.status === 'Applied'
                        ? 'bg-indigo-50 text-[#5c4ad1] border-indigo-200'
                        : 'bg-[#f8f7f4] text-[#1a1a1c] border-[rgba(26,26,28,0.12)]'
                    }`}
                  >
                    <option value="Saved">Saved</option>
                    <option value="Applied">Applied</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Offered">Offered 🎉</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setSelectedInternshipForKit(internship)}
                    className="btn-outline-editorial px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1"
                  >
                    <FileQuestion className="w-3.5 h-3.5 text-[#5c4ad1]" />
                    <span>Interview Kit</span>
                  </button>

                  <button
                    onClick={() => {
                      onAskAI(
                        `I am applying to ${internship.company} for the "${internship.title}" internship. My degree is ${profile.course} in ${profile.branch}, with skills in ${profile.currentSkills.map(s => s.name).join(', ')}. What should I highlight on my resume and how do I crack their technical rounds?`
                      );
                    }}
                    className="btn-solid-editorial px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1 shadow-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Prep Strategy</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* INTERVIEW KIT MODAL - Variation 3 */}
      {selectedInternshipForKit && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[rgba(26,26,28,0.08)] rounded-2xl w-full max-w-2xl shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(26,26,28,0.08)] bg-[#f8f7f4]">
              <div className="flex items-center space-x-2">
                <FileQuestion className="w-5 h-5 text-[#5c4ad1]" />
                <h3 className="font-serif text-xl font-bold text-[#1a1a1c]">
                  {selectedInternshipForKit.company} · Interview Preparation Kit
                </h3>
              </div>
              <button
                onClick={() => setSelectedInternshipForKit(null)}
                className="p-1 rounded-lg text-[#66666e] hover:text-[#1a1a1c] hover:bg-black/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-bold text-[#1a1a1c]">
                  Role: {selectedInternshipForKit.title}
                </h4>
                <p className="text-xs text-[#66666e]">{selectedInternshipForKit.description}</p>
              </div>

              {/* Stages */}
              <div className="space-y-2">
                <h5 className="font-mono-tag text-xs font-bold text-[#1a1a1c]">
                  Evaluation Stages Breakdown
                </h5>
                <div className="space-y-2">
                  {selectedInternshipForKit.interviewStages.map((stage, idx) => (
                    <div
                      key={stage}
                      className="flex items-center space-x-3 p-3 rounded-xl bg-[#f8f7f4] border border-[rgba(26,26,28,0.06)] text-xs"
                    >
                      <div className="w-6 h-6 rounded-lg bg-[#1a1a1c] text-white font-mono font-bold flex items-center justify-center shrink-0 text-xs">
                        {idx + 1}
                      </div>
                      <span className="font-semibold text-[#1a1a1c]">{stage}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mentor Advice */}
              <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-100 space-y-2">
                <div className="flex items-center space-x-2 text-xs font-bold text-[#5c4ad1]">
                  <Sparkles className="w-4 h-4 text-[#5c4ad1]" />
                  <span className="font-mono-tag">Ascent Mentor Insider Tips</span>
                </div>
                <p className="text-xs text-[#1a1a1c] leading-relaxed">
                  Focus on demonstrating strong fundamentals in{' '}
                  <span className="font-semibold text-[#5c4ad1]">
                    {selectedInternshipForKit.requiredSkills.slice(0, 3).join(', ')}
                  </span>
                  . Candidates who explain their algorithmic complexity and showcase live demo links in their portfolio project have a 3x higher shortlisting rate.
                </p>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-[rgba(26,26,28,0.08)]">
                <button
                  onClick={() => setSelectedInternshipForKit(null)}
                  className="btn-outline-editorial px-4 py-2 rounded-lg text-xs font-semibold"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const comp = selectedInternshipForKit;
                    setSelectedInternshipForKit(null);
                    onAskAI(
                      `Generate 3 technical mock interview questions with optimal solutions for the ${comp.title} position at ${comp.company}.`
                    );
                  }}
                  className="btn-solid-editorial px-4 py-2 rounded-lg text-xs font-semibold shadow-xs"
                >
                  Generate Mock Questions with AI
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
