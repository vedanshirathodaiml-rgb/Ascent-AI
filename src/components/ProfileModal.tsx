import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Plus, 
  Trash2, 
  GraduationCap, 
  Briefcase, 
  Code, 
  Clock, 
  Target, 
  Building,
  Check,
  RefreshCw,
  Zap,
  Award,
  MessageSquare,
  ExternalLink,
  Info,
  CheckCircle2,
  FolderGit2,
  User,
  School
} from 'lucide-react';
import { 
  StudentProfile, 
  SkillItem, 
  SkillLevel, 
  ProjectEntry, 
  InternshipEntry, 
  CertificationEntry,
  ExperienceFrequency 
} from '../types';
import { POPULAR_BRANCHES, POPULAR_TARGET_ROLES, POPULAR_SKILL_SUGGESTIONS } from '../data/mockData';

const AVATAR_PRESETS = [
  { label: 'Mr Bean (Default)', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
  { label: 'Alex (Engineer)', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80' },
  { label: 'Priya (Developer)', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80' },
  { label: 'Marcus (Analyst)', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
  { label: 'Sophia (Designer)', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
  { label: 'Rohan (Researcher)', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' }
];

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  onSaveProfile: (updatedProfile: StudentProfile, shouldRegenerateRoadmap: boolean) => void;
  isGenerating: boolean;
}

const COMMON_LANGUAGES = ['Python', 'C++', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Go', 'Rust', 'C#', 'R'];
const PREFERRED_INDUSTRIES = [
  'Artificial Intelligence & Robotics',
  'Enterprise Cloud & SaaS',
  'FinTech & Quantitative Finance',
  'Consumer Tech & Mobile Apps',
  'HealthTech & Medical Devices',
  'Automotive & Autonomous Systems',
  'Cybersecurity & Defense',
  'E-Commerce & Retail Tech'
];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  isGenerating
}) => {
  const [formData, setFormData] = useState<StudentProfile>(() => ({
    ...profile,
    name: profile.name || '',
    email: profile.email || '',
    avatar: profile.avatar || AVATAR_PRESETS[0].url,
    college: profile.college || '',
    bio: profile.bio || '',
    course: profile.course || '',
    branch: profile.branch || '',
    currentYear: profile.currentYear || '',
    cgpa: profile.cgpa || '',
    targetRole: profile.targetRole || '',
    preferredIndustry: profile.preferredIndustry || '',
    programmingLanguages: profile.programmingLanguages || [],
    dsaLevel: profile.dsaLevel || 'Beginner',
    aimlLevel: profile.aimlLevel || 'None',
    projectCount: profile.projectCount ?? (profile.projects?.length || 0),
    projects: profile.projects || [],
    hasInternshipExperience: profile.hasInternshipExperience ?? false,
    internshipCount: profile.internshipCount ?? (profile.internshipsList?.length || 0),
    internshipsList: profile.internshipsList || [],
    certifications: profile.certifications || [],
    communicationProfile: profile.communicationProfile || {
      presentationExperience: 'None',
      publicSpeakingExperience: 'None',
      mockInterviewExperience: 'None',
      selfAssessment: 'Beginner'
    }
  }));

  // Re-sync with incoming profile when modal opens or profile changes
  React.useEffect(() => {
    if (isOpen) {
      setFormData({
        ...profile,
        name: profile.name || '',
        email: profile.email || '',
        avatar: profile.avatar || AVATAR_PRESETS[0].url,
        college: profile.college || '',
        bio: profile.bio || '',
        course: profile.course || '',
        branch: profile.branch || '',
        currentYear: profile.currentYear || '',
        cgpa: profile.cgpa || '',
        targetRole: profile.targetRole || '',
        preferredIndustry: profile.preferredIndustry || '',
        programmingLanguages: profile.programmingLanguages || [],
        dsaLevel: profile.dsaLevel || 'Beginner',
        aimlLevel: profile.aimlLevel || 'None',
        projectCount: profile.projectCount ?? (profile.projects?.length || 0),
        projects: profile.projects || [],
        hasInternshipExperience: profile.hasInternshipExperience ?? false,
        internshipCount: profile.internshipCount ?? (profile.internshipsList?.length || 0),
        internshipsList: profile.internshipsList || [],
        certifications: profile.certifications || [],
        communicationProfile: profile.communicationProfile || {
          presentationExperience: 'None',
          publicSpeakingExperience: 'None',
          mockInterviewExperience: 'None',
          selfAssessment: 'Beginner'
        }
      });
    }
  }, [isOpen, profile]);

  const [activeSection, setActiveSection] = useState<'all' | 'personal' | 'academic' | 'tech' | 'projects' | 'internships' | 'certs' | 'comm' | 'career'>('all');
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState<SkillLevel>('Intermediate');
  const [regenerateRoadmap, setRegenerateRoadmap] = useState(true);

  // New Project Form Temporary State
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjTech, setNewProjTech] = useState('');
  const [newProjLink, setNewProjLink] = useState('');
  const [showAddProject, setShowAddProject] = useState(false);

  // New Internship Form Temporary State
  const [newInternRole, setNewInternRole] = useState('');
  const [newInternCompany, setNewInternCompany] = useState('');
  const [newInternDomain, setNewInternDomain] = useState('');
  const [newInternDuration, setNewInternDuration] = useState('3 Months');
  const [showAddIntern, setShowAddIntern] = useState(false);

  // New Certification Form Temporary State
  const [newCertName, setNewCertName] = useState('');
  const [newCertOrg, setNewCertOrg] = useState('');
  const [newCertDomain, setNewCertDomain] = useState('');
  const [newCertStatus, setNewCertStatus] = useState<'Completed' | 'In Progress'>('Completed');
  const [showAddCert, setShowAddCert] = useState(false);

  if (!isOpen) return null;

  // Skill Handlers
  const handleAddSkill = (nameToAdd?: string) => {
    const skillName = (nameToAdd || newSkillName).trim();
    if (!skillName) return;

    if (formData.currentSkills.some(s => s.name.toLowerCase() === skillName.toLowerCase())) {
      return;
    }

    setFormData(prev => ({
      ...prev,
      currentSkills: [
        ...prev.currentSkills,
        { name: skillName, level: newSkillLevel }
      ]
    }));
    setNewSkillName('');
  };

  const handleRemoveSkill = (skillName: string) => {
    setFormData(prev => ({
      ...prev,
      currentSkills: prev.currentSkills.filter(s => s.name !== skillName)
    }));
  };

  const handleSkillLevelChange = (skillName: string, level: SkillLevel) => {
    setFormData(prev => ({
      ...prev,
      currentSkills: prev.currentSkills.map(s => 
        s.name === skillName ? { ...s, level } : s
      )
    }));
  };

  const toggleLanguage = (lang: string) => {
    setFormData(prev => {
      const current = prev.programmingLanguages || [];
      const exists = current.includes(lang);
      const updated = exists ? current.filter(l => l !== lang) : [...current, lang];
      return { ...prev, programmingLanguages: updated };
    });
  };

  // Project Handlers
  const handleAddProject = () => {
    if (!newProjTitle.trim()) return;
    const newProj: ProjectEntry = {
      id: `proj-${Date.now()}`,
      title: newProjTitle.trim(),
      description: newProjDesc.trim(),
      technologies: newProjTech.split(',').map(t => t.trim()).filter(Boolean),
      link: newProjLink.trim() || undefined
    };
    setFormData(prev => {
      const list = [...(prev.projects || []), newProj];
      return { ...prev, projects: list, projectCount: list.length };
    });
    setNewProjTitle('');
    setNewProjDesc('');
    setNewProjTech('');
    setNewProjLink('');
    setShowAddProject(false);
  };

  const handleRemoveProject = (id: string) => {
    setFormData(prev => {
      const list = (prev.projects || []).filter(p => p.id !== id);
      return { ...prev, projects: list, projectCount: list.length };
    });
  };

  // Internship Handlers
  const handleAddInternship = () => {
    if (!newInternRole.trim()) return;
    const newIntern: InternshipEntry = {
      id: `intern-${Date.now()}`,
      role: newInternRole.trim(),
      company: newInternCompany.trim() || undefined,
      domain: newInternDomain.trim() || 'Software Development',
      duration: newInternDuration.trim() || '3 Months'
    };
    setFormData(prev => {
      const list = [...(prev.internshipsList || []), newIntern];
      return { 
        ...prev, 
        hasInternshipExperience: true,
        internshipsList: list, 
        internshipCount: list.length 
      };
    });
    setNewInternRole('');
    setNewInternCompany('');
    setNewInternDomain('');
    setNewInternDuration('3 Months');
    setShowAddIntern(false);
  };

  const handleRemoveInternship = (id: string) => {
    setFormData(prev => {
      const list = (prev.internshipsList || []).filter(i => i.id !== id);
      return { 
        ...prev, 
        hasInternshipExperience: list.length > 0,
        internshipsList: list, 
        internshipCount: list.length 
      };
    });
  };

  // Certification Handlers
  const handleAddCertification = () => {
    if (!newCertName.trim()) return;
    const newCert: CertificationEntry = {
      id: `cert-${Date.now()}`,
      name: newCertName.trim(),
      issuingOrganization: newCertOrg.trim() || 'Online Learning Platform',
      domain: newCertDomain.trim() || 'Technology',
      status: newCertStatus
    };
    setFormData(prev => ({
      ...prev,
      certifications: [...(prev.certifications || []), newCert]
    }));
    setNewCertName('');
    setNewCertOrg('');
    setNewCertDomain('');
    setShowAddCert(false);
  };

  const handleRemoveCertification = (id: string) => {
    setFormData(prev => ({
      ...prev,
      certifications: (prev.certifications || []).filter(c => c.id !== id)
    }));
  };

  // Preset Handlers
  const applyPresetProfile = (type: 'aiml' | 'ece-web' | 'mech-data') => {
    if (type === 'aiml') {
      setFormData(prev => ({
        ...prev,
        course: 'B.Tech',
        branch: 'Artificial Intelligence & Machine Learning',
        cgpa: '8.8 / 10',
        targetRole: 'AI/ML Engineer',
        preferredIndustry: 'Artificial Intelligence & Robotics',
        programmingLanguages: ['Python', 'C++', 'SQL'],
        dsaLevel: 'Intermediate',
        aimlLevel: 'Intermediate',
        currentSkills: [
          { name: 'Python', level: 'Intermediate' },
          { name: 'Machine Learning Foundations', level: 'Intermediate' },
          { name: 'SQL', level: 'Beginner' },
          { name: 'Git & GitHub', level: 'Intermediate' },
          { name: 'Data Analysis (Pandas/NumPy)', level: 'Intermediate' }
        ],
        hasInternshipExperience: true,
        internshipCount: 1,
        internshipsList: [
          {
            id: 'intern-preset-1',
            role: 'Applied ML Intern',
            company: 'TechVision AI',
            domain: 'Computer Vision',
            duration: '2 Months'
          }
        ],
        certifications: [
          {
            id: 'cert-preset-1',
            name: 'Deep Learning Specialization',
            issuingOrganization: 'DeepLearning.AI',
            domain: 'Neural Networks',
            status: 'Completed'
          }
        ],
        communicationProfile: {
          presentationExperience: 'Some',
          publicSpeakingExperience: 'Some',
          mockInterviewExperience: 'Some',
          selfAssessment: 'Intermediate'
        },
        targetCompanies: ['Google', 'Microsoft', 'NVIDIA', 'Scale AI'],
        careerGoalNote: 'Crack Summer 2026 AI/ML internship, build production RAG app, master PyTorch.'
      }));
    } else if (type === 'ece-web') {
      setFormData(prev => ({
        ...prev,
        course: 'B.Tech',
        branch: 'Electronics & Communication Engineering',
        cgpa: '8.4 / 10',
        targetRole: 'Full Stack Web Developer',
        preferredIndustry: 'Enterprise Cloud & SaaS',
        programmingLanguages: ['JavaScript', 'TypeScript', 'C++', 'HTML/CSS'],
        dsaLevel: 'Intermediate',
        aimlLevel: 'Beginner',
        currentSkills: [
          { name: 'C++', level: 'Intermediate' },
          { name: 'JavaScript', level: 'Intermediate' },
          { name: 'HTML & CSS', level: 'Intermediate' },
          { name: 'Git & GitHub', level: 'Beginner' },
          { name: 'React.js', level: 'Beginner' }
        ],
        hasInternshipExperience: false,
        internshipsList: [],
        internshipCount: 0,
        certifications: [
          {
            id: 'cert-preset-2',
            name: 'Meta Front-End Developer Professional Certificate',
            issuingOrganization: 'Coursera / Meta',
            domain: 'Web Development',
            status: 'Completed'
          }
        ],
        communicationProfile: {
          presentationExperience: 'Regular',
          publicSpeakingExperience: 'Some',
          mockInterviewExperience: 'Some',
          selfAssessment: 'Intermediate'
        },
        targetCompanies: ['Amazon', 'Uber', 'Atlassian', 'Razorpay'],
        careerGoalNote: 'Transitioning from ECE into high-scale software engineering. Need strong DSA and modern web stack.'
      }));
    } else if (type === 'mech-data') {
      setFormData(prev => ({
        ...prev,
        course: 'B.Tech',
        branch: 'Mechanical Engineering',
        cgpa: '8.2 / 10',
        targetRole: 'Data Scientist & Analytics Specialist',
        preferredIndustry: 'Automotive & Autonomous Systems',
        programmingLanguages: ['Python', 'SQL', 'R'],
        dsaLevel: 'Beginner',
        aimlLevel: 'Beginner',
        currentSkills: [
          { name: 'Python', level: 'Intermediate' },
          { name: 'MATLAB', level: 'Intermediate' },
          { name: 'SQL', level: 'Beginner' },
          { name: 'Data Analysis (Pandas/NumPy)', level: 'Intermediate' }
        ],
        hasInternshipExperience: false,
        internshipsList: [],
        internshipCount: 0,
        certifications: [
          {
            id: 'cert-preset-3',
            name: 'Google Data Analytics Certificate',
            issuingOrganization: 'Google / Coursera',
            domain: 'Data Analytics',
            status: 'Completed'
          }
        ],
        communicationProfile: {
          presentationExperience: 'Some',
          publicSpeakingExperience: 'None',
          mockInterviewExperience: 'None',
          selfAssessment: 'Beginner'
        },
        targetCompanies: ['Tesla', 'Boeing', 'Stripe', 'Walmart Labs'],
        careerGoalNote: 'Leveraging quantitative engineering modeling to transition into data science and analytics.'
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData, regenerateRoadmap);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[rgba(26,26,28,0.12)] rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-6 text-[#1a1a1c]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(26,26,28,0.08)] bg-[#f8f7f4]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#1a1a1c] text-white flex items-center justify-center shadow-xs">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#1a1a1c]">Student Career Credentials &amp; Onboarding</h2>
              <p className="text-xs text-[#66666e]">
                Provide comprehensive background for explainable AI Career Readiness scoring &amp; roadmap synthesis
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#66666e] hover:text-[#1a1a1c] hover:bg-black/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Demo Profiles Bar */}
        <div className="bg-[#f8f7f4]/80 px-6 py-2.5 border-b border-[rgba(26,26,28,0.06)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center space-x-2">
            <span className="text-[#66666e] font-medium flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              Quick Presets:
            </span>
            <button
              type="button"
              onClick={() => applyPresetProfile('aiml')}
              className="px-2.5 py-1 rounded-md bg-white hover:bg-black/5 text-[#1a1a1c] border border-[rgba(26,26,28,0.1)] transition-colors font-medium"
            >
              AI &amp; ML Student
            </button>
            <button
              type="button"
              onClick={() => applyPresetProfile('ece-web')}
              className="px-2.5 py-1 rounded-md bg-white hover:bg-black/5 text-[#1a1a1c] border border-[rgba(26,26,28,0.1)] transition-colors font-medium"
            >
              ECE → Full Stack SDE
            </button>
            <button
              type="button"
              onClick={() => applyPresetProfile('mech-data')}
              className="px-2.5 py-1 rounded-md bg-white hover:bg-black/5 text-[#1a1a1c] border border-[rgba(26,26,28,0.1)] transition-colors font-medium"
            >
              Mechanical → Data Science
            </button>
          </div>

          <span className="font-mono-tag text-[10px] text-[#66666e] hidden sm:inline">
            8 Comprehensive Evaluation Dimensions
          </span>
        </div>

        {/* Navigation Section Filter Pills */}
        <div className="bg-black/[0.02] px-6 py-2 border-b border-[rgba(26,26,28,0.06)] flex items-center space-x-1.5 overflow-x-auto scrollbar-none">
          {[
            { id: 'all', label: 'All Sections' },
            { id: 'personal', label: '1. Personal Info' },
            { id: 'academic', label: '2. Academic Info' },
            { id: 'tech', label: '3. Technical Skills & DSA' },
            { id: 'projects', label: '4. Projects' },
            { id: 'internships', label: '5. Internships' },
            { id: 'certs', label: '6. Certifications' },
            { id: 'comm', label: '7. Communication' },
            { id: 'career', label: '8. Career Goal' }
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSection(tab.id as any)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeSection === tab.id
                  ? 'bg-white text-[#1a1a1c] shadow-xs'
                  : 'text-[#66666e] hover:text-[#1a1a1c]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-7 max-h-[72vh] overflow-y-auto">
          {/* ========================================================= */}
          {/* 1. PERSONAL INFO & STUDENT IDENTITY */}
          {/* ========================================================= */}
          {(activeSection === 'all' || activeSection === 'personal') && (
            <div className="space-y-4 bg-[#f8f7f4] p-5 rounded-2xl border border-[rgba(26,26,28,0.08)] text-[#1a1a1c]">
              <div className="flex items-center justify-between pb-2 border-b border-[rgba(26,26,28,0.08)]">
                <div className="flex items-center space-x-2 text-[#5c4ad1]">
                  <User className="w-4 h-4" />
                  <h3 className="font-serif text-base font-bold text-[#1a1a1c]">
                    1. Personal Info &amp; Student Identity
                  </h3>
                </div>
                <span className="font-mono-tag text-[10px] text-[#66666e]">
                  Edit Name, Email, Avatar &amp; Bio
                </span>
              </div>

              {/* Avatar selection & preview */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-3.5 bg-white rounded-xl border border-[rgba(26,26,28,0.06)] shadow-2xs">
                <div className="flex items-center space-x-3 shrink-0">
                  <img
                    src={formData.avatar}
                    alt={formData.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-[#5c4ad1]/30 shadow-xs"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';
                    }}
                  />
                  <div>
                    <span className="font-serif text-base font-bold text-[#1a1a1c] block">
                      {formData.name || 'Your Name'}
                    </span>
                    <span className="font-mono text-xs text-[#66666e] block truncate max-w-[180px]">
                      {formData.email || 'email@example.com'}
                    </span>
                  </div>
                </div>

                <div className="flex-1 space-y-1.5 border-t sm:border-t-0 sm:border-l sm:pl-4 border-[rgba(26,26,28,0.08)] pt-2 sm:pt-0">
                  <span className="font-mono-tag text-[10px] text-[#66666e] block">
                    Choose Avatar Preset or Custom Image URL
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    {AVATAR_PRESETS.map((av, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setFormData({ ...formData, avatar: av.url })}
                        className={`w-7 h-7 rounded-full overflow-hidden border-2 transition-transform hover:scale-105 ${
                          formData.avatar === av.url ? 'border-[#5c4ad1] ring-2 ring-[#5c4ad1]/30' : 'border-transparent'
                        }`}
                        title={av.label}
                      >
                        <img src={av.url} alt={av.label} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                  <input
                    type="url"
                    value={formData.avatar}
                    onChange={e => setFormData({ ...formData, avatar: e.target.value })}
                    placeholder="Or paste custom profile image URL..."
                    className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-2.5 py-1.5 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                  />
                </div>
              </div>

              {/* Name, Email & College Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="e.g. Mr Bean"
                    className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="e.g. vedanshi.rathod@university.edu"
                    className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                    College / University
                  </label>
                  <input
                    type="text"
                    value={formData.college || ''}
                    onChange={e => setFormData({ ...formData, college: e.target.value })}
                    placeholder="e.g. Stanford University / State Tech University"
                    className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                  Professional Bio / Student Headline
                </label>
                <input
                  type="text"
                  value={formData.bio || ''}
                  onChange={e => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="e.g. 3rd-year AI & Machine Learning student passionate about computer vision, PyTorch & scalable systems"
                  className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                />
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 2. ACADEMIC INFORMATION */}
          {/* ========================================================= */}
          {(activeSection === 'all' || activeSection === 'academic') && (
            <div className="space-y-4 bg-[#f8f7f4] p-5 rounded-2xl border border-[rgba(26,26,28,0.08)] text-[#1a1a1c]">
              <div className="flex items-center space-x-2 text-[#5c4ad1] pb-2 border-b border-[rgba(26,26,28,0.08)]">
                <GraduationCap className="w-4 h-4" />
                <h3 className="font-serif text-base font-bold text-[#1a1a1c]">
                  2. Academic Information
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                    Degree / Course *
                  </label>
                  <input
                    type="text"
                    value={formData.course}
                    onChange={e => setFormData({ ...formData, course: e.target.value })}
                    required
                    placeholder="e.g. B.Tech, MCA, B.Sc"
                    className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                    Engineering Branch / Major *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      list="branch-list"
                      value={formData.branch}
                      onChange={e => setFormData({ ...formData, branch: e.target.value })}
                      required
                      placeholder="e.g. Artificial Intelligence"
                      className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                    />
                    <datalist id="branch-list">
                      {POPULAR_BRANCHES.map(b => (
                        <option key={b} value={b} />
                      ))}
                    </datalist>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1">
                    Year / Semester
                  </label>
                  <input
                    type="text"
                    value={formData.currentYear}
                    onChange={e => setFormData({ ...formData, currentYear: e.target.value })}
                    placeholder="e.g. 3rd Year (6th Sem)"
                    className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a1c] mb-1 flex items-center justify-between">
                    <span>CGPA / Percentage</span>
                    <span className="font-mono-tag text-[10px] text-[#66666e]">Scale of 10</span>
                  </label>
                  <input
                    type="text"
                    value={formData.cgpa || ''}
                    onChange={e => setFormData({ ...formData, cgpa: e.target.value })}
                    placeholder="e.g. 8.8 / 10 or 85%"
                    className="w-full bg-white border border-[rgba(26,26,28,0.12)] rounded-lg px-3 py-2 text-xs text-[#1a1a1c] focus:outline-none focus:border-[#5c4ad1]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 3. TECHNICAL SKILLS & DSA */}
          {/* ========================================================= */}
          {(activeSection === 'all' || activeSection === 'tech') && (
            <div className="space-y-4 bg-[#f8f7f4] p-5 rounded-2xl border border-[rgba(26,26,28,0.08)] text-[#1a1a1c]">
              <div className="flex items-center justify-between pb-2 border-b border-[rgba(26,26,28,0.08)]">
                <div className="flex items-center space-x-2 text-[#5c4ad1]">
                  <Code className="w-4 h-4" />
                  <h3 className="font-serif text-base font-bold text-[#1a1a1c]">
                    3. Technical Skills &amp; DSA Proficiency
                  </h3>
                </div>
                <span className="font-mono-tag text-[10px] text-[#66666e]">
                  {formData.currentSkills.length} Verified Skills
                </span>
              </div>

              {/* Core Languages Multi-selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Programming Languages Mastered
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {COMMON_LANGUAGES.map(lang => {
                    const isSelected = (formData.programmingLanguages || []).includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => toggleLanguage(lang)}
                        className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all ${
                          isSelected
                            ? 'bg-blue-600/30 border-blue-500 text-blue-200 shadow-sm'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '}
                        {lang}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* DSA & AI/ML Levels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <label className="block text-xs font-semibold text-purple-300 mb-1">
                    DSA (Data Structures &amp; Algorithms) Level
                  </label>
                  <p className="text-[11px] text-slate-400 mb-2">
                    Used to recommend interview-ready problem sheets.
                  </p>
                  <select
                    value={formData.dsaLevel || 'Intermediate'}
                    onChange={e => setFormData({ ...formData, dsaLevel: e.target.value as SkillLevel })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-purple-500 font-semibold"
                  >
                    <option value="Beginner">Beginner (Basic Arrays, Strings, Sorting)</option>
                    <option value="Intermediate">Intermediate (Trees, Graphs, HashMaps, Mediums)</option>
                    <option value="Advanced">Advanced (Dynamic Programming, Segment Trees, Hard)</option>
                  </select>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <label className="block text-xs font-semibold text-emerald-300 mb-1">
                    AI / ML Knowledge Level (Where Applicable)
                  </label>
                  <p className="text-[11px] text-slate-400 mb-2">
                    Foundational math, modeling, and deep learning framework familiarity.
                  </p>
                  <select
                    value={formData.aimlLevel || 'None'}
                    onChange={e => setFormData({ ...formData, aimlLevel: e.target.value as any })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-semibold"
                  >
                    <option value="None">None / Not Target Focus</option>
                    <option value="Beginner">Beginner (Scikit-Learn, Regression, Pandas)</option>
                    <option value="Intermediate">Intermediate (PyTorch/TF, Neural Nets, RAG)</option>
                    <option value="Advanced">Advanced (Custom Training, Transformers, MLOps)</option>
                  </select>
                </div>
              </div>

              {/* Skills Tags Manager */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-semibold text-slate-300">
                  Technical &amp; Engineering Skills Tags
                </label>
                <div className="flex flex-wrap gap-2 p-3 bg-slate-900/80 rounded-xl border border-slate-800 min-h-[50px] items-center">
                  {formData.currentSkills.map(skill => (
                    <div
                      key={skill.name}
                      className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200"
                    >
                      <span className="font-medium">{skill.name}</span>
                      <select
                        value={skill.level}
                        onChange={e => handleSkillLevelChange(skill.name, e.target.value as SkillLevel)}
                        className="bg-slate-900 border border-slate-700 text-[10px] rounded px-1 py-0.5 text-indigo-300 focus:outline-none"
                      >
                        <option value="Beginner">Beg</option>
                        <option value="Intermediate">Int</option>
                        <option value="Advanced">Adv</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill.name)}
                        className="text-slate-400 hover:text-red-400 transition-colors ml-1"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add Custom Skill input */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    value={newSkillName}
                    onChange={e => setNewSkillName(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    placeholder="Add custom skill (e.g. Docker, PyTorch, FastAPI, Kubernetes)..."
                  />
                  <select
                    value={newSkillLevel}
                    onChange={e => setNewSkillLevel(e.target.value as SkillLevel)}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleAddSkill()}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 4. PROJECT EXPERIENCE */}
          {/* ========================================================= */}
          {(activeSection === 'all' || activeSection === 'projects') && (
            <div className="space-y-4 bg-slate-950/50 p-5 rounded-2xl border border-slate-800/90">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center space-x-2 text-emerald-400">
                  <FolderGit2 className="w-4 h-4" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    4. Project Experience
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddProject(prev => !prev)}
                  className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-600/30"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              </div>

              {/* Project Cards List */}
              <div className="space-y-2.5">
                {(formData.projects || []).length === 0 ? (
                  <p className="text-xs text-slate-500 italic p-3 bg-slate-900/60 rounded-xl">
                    No projects recorded yet. Click &quot;Add Project&quot; to showcase your portfolio deliverables.
                  </p>
                ) : (
                  formData.projects?.map(proj => (
                    <div
                      key={proj.id}
                      className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-xs font-bold text-white">{proj.title}</h4>
                          {proj.link && (
                            <a
                              href={proj.link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[11px] text-blue-400 hover:underline flex items-center gap-0.5"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>Link</span>
                            </a>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          {proj.description}
                        </p>
                        <div className="flex flex-wrap gap-1 pt-1">
                          {proj.technologies.map(t => (
                            <span
                              key={t}
                              className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveProject(proj.id)}
                        className="text-slate-500 hover:text-red-400 p-1"
                        title="Delete project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Add Project Drawer */}
              {showAddProject && (
                <div className="bg-slate-900 border border-emerald-500/30 rounded-xl p-4 space-y-3 mt-3">
                  <h4 className="text-xs font-bold text-emerald-300">Add New Project Deliverable</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={newProjTitle}
                      onChange={e => setNewProjTitle(e.target.value)}
                      placeholder="Project Title (e.g. Distributed Cache in Go)..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={newProjLink}
                      onChange={e => setNewProjLink(e.target.value)}
                      placeholder="GitHub or Live Demo URL (Optional)..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <input
                    type="text"
                    value={newProjTech}
                    onChange={e => setNewProjTech(e.target.value)}
                    placeholder="Technologies used, separated by commas (e.g. Python, PyTorch, Docker)..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                  />
                  <textarea
                    value={newProjDesc}
                    onChange={e => setNewProjDesc(e.target.value)}
                    rows={2}
                    placeholder="Brief description of what you built and the problem it solved..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                  />
                  <div className="flex justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => setShowAddProject(false)}
                      className="px-3 py-1 text-xs text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleAddProject}
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg"
                    >
                      Save Project
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* 5. INTERNSHIP EXPERIENCE */}
          {/* ========================================================= */}
          {(activeSection === 'all' || activeSection === 'internships') && (
            <div className="space-y-4 bg-slate-950/50 p-5 rounded-2xl border border-slate-800/90">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center space-x-2 text-indigo-400">
                  <Briefcase className="w-4 h-4" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    5. Internship Experience
                  </h3>
                </div>
                <div className="flex items-center space-x-2">
                  <label className="text-xs text-slate-300 flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.hasInternshipExperience || false}
                      onChange={e => setFormData({ ...formData, hasInternshipExperience: e.target.checked })}
                      className="w-3.5 h-3.5 rounded text-indigo-600 bg-slate-900 border-slate-700"
                    />
                    <span>Has prior internship experience</span>
                  </label>
                  {formData.hasInternshipExperience && (
                    <button
                      type="button"
                      onClick={() => setShowAddIntern(prev => !prev)}
                      className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold hover:bg-indigo-600/30"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Internship</span>
                    </button>
                  )}
                </div>
              </div>

              {formData.hasInternshipExperience ? (
                <div className="space-y-2.5">
                  {(formData.internshipsList || []).length === 0 ? (
                    <p className="text-xs text-slate-500 italic p-3 bg-slate-900/60 rounded-xl">
                      Internship checked as Yes. Click &quot;Add Internship&quot; to specify your role, company, and duration.
                    </p>
                  ) : (
                    formData.internshipsList?.map(intern => (
                      <div
                        key={intern.id}
                        className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center justify-between"
                      >
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-bold text-white">{intern.role}</span>
                            {intern.company && (
                              <span className="text-xs text-indigo-300 font-medium">
                                @ {intern.company}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400">
                            {intern.domain} • Duration: {intern.duration}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveInternship(intern.id)}
                          className="text-slate-500 hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              ) : (
                <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-800/60 text-xs text-slate-400 flex items-center justify-between">
                  <span>No prior formal internship recorded. The AI roadmap will prioritize early-career internship targets for you.</span>
                  <span className="text-[10px] text-indigo-400 font-mono">Status: Seeking 1st Internship</span>
                </div>
              )}

              {/* Add Internship Drawer */}
              {showAddIntern && (
                <div className="bg-slate-900 border border-indigo-500/30 rounded-xl p-4 space-y-3 mt-3">
                  <h4 className="text-xs font-bold text-indigo-300">Add Prior Internship Record</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={newInternRole}
                      onChange={e => setNewInternRole(e.target.value)}
                      placeholder="Role (e.g. SDE Intern, Data Intern)..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={newInternCompany}
                      onChange={e => setNewInternCompany(e.target.value)}
                      placeholder="Company / Lab Name..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={newInternDomain}
                      onChange={e => setNewInternDomain(e.target.value)}
                      placeholder="Domain (e.g. Full Stack, Computer Vision, Cloud Ops)..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={newInternDuration}
                      onChange={e => setNewInternDuration(e.target.value)}
                      placeholder="Duration (e.g. 2 Months, 6 Months Co-op)..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => setShowAddIntern(false)}
                      className="px-3 py-1 text-xs text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleAddInternship}
                      className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg"
                    >
                      Save Internship
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* 6. CERTIFICATIONS */}
          {/* ========================================================= */}
          {(activeSection === 'all' || activeSection === 'certs') && (
            <div className="space-y-4 bg-slate-950/50 p-5 rounded-2xl border border-slate-800/90">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center space-x-2 text-rose-400">
                  <Award className="w-4 h-4" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    6. Industry Certifications
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddCert(prev => !prev)}
                  className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-rose-600/20 text-rose-300 border border-rose-500/30 text-xs font-semibold hover:bg-rose-600/30"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Certification</span>
                </button>
              </div>

              {/* Certifications List */}
              <div className="space-y-2">
                {(formData.certifications || []).length === 0 ? (
                  <p className="text-xs text-slate-500 italic p-3 bg-slate-900/60 rounded-xl">
                    No certifications added yet. Click &quot;Add Certification&quot; to list AWS, Google Cloud, DeepLearning.AI, or Meta credentials.
                  </p>
                ) : (
                  formData.certifications?.map(cert => (
                    <div
                      key={cert.id}
                      className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center justify-between"
                    >
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-white">{cert.name}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                            cert.status === 'Completed'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}>
                            {cert.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">
                          {cert.issuingOrganization} • {cert.domain}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveCertification(cert.id)}
                        className="text-slate-500 hover:text-red-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Add Certification Drawer */}
              {showAddCert && (
                <div className="bg-slate-900 border border-rose-500/30 rounded-xl p-4 space-y-3 mt-3">
                  <h4 className="text-xs font-bold text-rose-300">Add Verified Certification</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={newCertName}
                      onChange={e => setNewCertName(e.target.value)}
                      placeholder="Certification Name (e.g. AWS Solutions Architect)..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={newCertOrg}
                      onChange={e => setNewCertOrg(e.target.value)}
                      placeholder="Issuing Org (e.g. Google Cloud, Coursera, Meta)..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={newCertDomain}
                      onChange={e => setNewCertDomain(e.target.value)}
                      placeholder="Domain/Skill (e.g. Cloud Architecture, Deep Learning)..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                    />
                    <select
                      value={newCertStatus}
                      onChange={e => setNewCertStatus(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                    >
                      <option value="Completed">Completed</option>
                      <option value="In Progress">In Progress</option>
                    </select>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => setShowAddCert(false)}
                      className="px-3 py-1 text-xs text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleAddCertification}
                      className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg"
                    >
                      Save Certification
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* 7. COMMUNICATION & PROFESSIONAL EXPERIENCE */}
          {/* ========================================================= */}
          {(activeSection === 'all' || activeSection === 'comm') && (
            <div className="space-y-4 bg-slate-950/50 p-5 rounded-2xl border border-slate-800/90">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center space-x-2 text-cyan-400">
                  <MessageSquare className="w-4 h-4" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    7. Professional Communication Practice
                  </h3>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  Self-Reported Indicator
                </span>
              </div>

              {/* Informative Disclaimer */}
              <div className="bg-cyan-950/20 border border-cyan-500/20 rounded-xl p-3 text-xs text-slate-300 flex items-start space-x-2">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <p>
                  Communication metrics are self-reported by the student to guide mentorship matching and interview preparation. They are not an objectively certified test.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    Presentation Experience
                  </label>
                  <select
                    value={formData.communicationProfile?.presentationExperience || 'Some'}
                    onChange={e => setFormData({
                      ...formData,
                      communicationProfile: {
                        ...formData.communicationProfile!,
                        presentationExperience: e.target.value as ExperienceFrequency
                      }
                    })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                  >
                    <option value="None">None (Rarely presented in public/class)</option>
                    <option value="Some">Some (Academic project demos &amp; seminars)</option>
                    <option value="Regular">Regular (Club leads, hackathon pitches, confs)</option>
                  </select>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    Public Speaking &amp; Extempore Experience
                  </label>
                  <select
                    value={formData.communicationProfile?.publicSpeakingExperience || 'Some'}
                    onChange={e => setFormData({
                      ...formData,
                      communicationProfile: {
                        ...formData.communicationProfile!,
                        publicSpeakingExperience: e.target.value as ExperienceFrequency
                      }
                    })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                  >
                    <option value="None">None</option>
                    <option value="Some">Some</option>
                    <option value="Regular">Regular</option>
                  </select>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    Mock Interview Practice Experience
                  </label>
                  <select
                    value={formData.communicationProfile?.mockInterviewExperience || 'Some'}
                    onChange={e => setFormData({
                      ...formData,
                      communicationProfile: {
                        ...formData.communicationProfile!,
                        mockInterviewExperience: e.target.value as ExperienceFrequency
                      }
                    })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                  >
                    <option value="None">None (Never done a technical/HR mock)</option>
                    <option value="Some">Some (1-2 peer practice sessions)</option>
                    <option value="Regular">Regular (Consistent mentor/mock rehearsals)</option>
                  </select>
                </div>

                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <label className="block text-xs font-semibold text-slate-200 mb-1">
                    Communication Self-Assessment
                  </label>
                  <select
                    value={formData.communicationProfile?.selfAssessment || 'Intermediate'}
                    onChange={e => setFormData({
                      ...formData,
                      communicationProfile: {
                        ...formData.communicationProfile!,
                        selfAssessment: e.target.value as SkillLevel
                      }
                    })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
                  >
                    <option value="Beginner">Beginner (Working on articulating thoughts)</option>
                    <option value="Intermediate">Intermediate (Comfortable in team syncs)</option>
                    <option value="Advanced">Advanced (Confident technical storytelling)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 8. CAREER GOAL */}
          {/* ========================================================= */}
          {(activeSection === 'all' || activeSection === 'career') && (
            <div className="space-y-4 bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-slate-900 p-5 rounded-2xl border border-blue-900/40">
              <div className="flex items-center space-x-2 text-blue-300 pb-2 border-b border-slate-800">
                <Target className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  8. Career Aspirations &amp; Goals
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-blue-200 mb-1">
                    Target Role to Become *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      list="roles-list"
                      value={formData.targetRole}
                      onChange={e => setFormData({ ...formData, targetRole: e.target.value })}
                      required
                      placeholder="e.g. AI/ML Engineer, Full Stack Web Developer..."
                      className="w-full bg-slate-950 border border-blue-800/80 rounded-lg px-3.5 py-2 text-xs text-white font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <datalist id="roles-list">
                      {POPULAR_TARGET_ROLES.map(r => (
                        <option key={r} value={r} />
                      ))}
                    </datalist>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Preferred Industry / Domain
                  </label>
                  <select
                    value={formData.preferredIndustry || 'Artificial Intelligence & Robotics'}
                    onChange={e => setFormData({ ...formData, preferredIndustry: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  >
                    {PREFERRED_INDUSTRIES.map(ind => (
                      <option key={ind} value={ind}>{ind}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Available Weekly Study Hours</span>
                  </label>
                  <input
                    type="number"
                    min={4}
                    max={60}
                    value={formData.weeklyHours}
                    onChange={e => setFormData({ ...formData, weeklyHours: parseInt(e.target.value) || 12 })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center space-x-1">
                    <Building className="w-3.5 h-3.5 text-slate-400" />
                    <span>Target Graduation Year</span>
                  </label>
                  <input
                    type="number"
                    min={2024}
                    max={2030}
                    value={formData.targetGraduationYear}
                    onChange={e => setFormData({ ...formData, targetGraduationYear: parseInt(e.target.value) || 2026 })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Specific Goals / Dream Companies (Optional)
                </label>
                <input
                  type="text"
                  value={formData.careerGoalNote || ''}
                  onChange={e => setFormData({ ...formData, careerGoalNote: e.target.value })}
                  placeholder="e.g. Aiming for Google, NVIDIA, or remote product startups for Summer 2026"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          )}

          {/* Regenerate Roadmap Checkbox */}
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#f8f7f4] border border-[rgba(26,26,28,0.08)]">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="regen-check"
                checked={regenerateRoadmap}
                onChange={e => setRegenerateRoadmap(e.target.checked)}
                className="w-4 h-4 rounded text-[#5c4ad1] bg-white border-[rgba(26,26,28,0.2)] focus:ring-[#5c4ad1]"
              />
              <label htmlFor="regen-check" className="text-xs text-[#1a1a1c] cursor-pointer">
                <span className="font-semibold text-[#1a1a1c] block">
                  Regenerate personalized career roadmap with updated credentials
                </span>
                <span className="text-[11px] text-[#66666e]">
                  Synthesize an updated stepwise curriculum that factors in your projects, internships, and certifications.
                </span>
              </label>
            </div>
            <Sparkles className="w-5 h-5 text-[#5c4ad1] hidden sm:block" />
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-[rgba(26,26,28,0.08)]">
            <button
              type="button"
              onClick={onClose}
              className="btn-outline-editorial px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isGenerating}
              className="btn-solid-editorial flex items-center space-x-2 px-5 py-2.5 rounded-lg text-xs font-semibold shadow-xs disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Personalized Roadmap...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Save Credentials &amp; Update Assessment</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
