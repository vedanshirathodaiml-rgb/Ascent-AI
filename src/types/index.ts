export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type ExperienceFrequency = 'None' | 'Some' | 'Regular';

export interface SkillItem {
  name: string;
  level: SkillLevel;
  category?: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface InternshipEntry {
  id: string;
  role: string;
  company?: string;
  domain: string;
  duration: string; // e.g. "3 Months"
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuingOrganization: string;
  domain: string;
  status: 'Completed' | 'In Progress';
}

export interface ProfessionalCommunicationProfile {
  presentationExperience: ExperienceFrequency;
  publicSpeakingExperience: ExperienceFrequency;
  mockInterviewExperience: ExperienceFrequency;
  selfAssessment: SkillLevel;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  college?: string;
  bio?: string;

  // 1. Academic Information
  course: string; // e.g. "B.Tech", "B.Sc", "MCA", "B.E."
  branch: string; // e.g. "Artificial Intelligence & Data Science", "Computer Science", "Electronics & Comm"
  currentYear: string; // e.g. "3rd Year (6th Sem)", "2nd Year", "Final Year"
  targetGraduationYear: number;
  cgpa?: string; // e.g. "8.8 / 10" or "88%"

  // 2. Technical Skills
  currentSkills: SkillItem[];
  programmingLanguages?: string[];
  dsaLevel?: SkillLevel;
  aimlLevel?: SkillLevel | 'None';

  // 3. Project Experience
  projects?: ProjectEntry[];
  projectCount?: number;

  // 4. Internship Experience
  hasInternshipExperience?: boolean;
  internshipCount?: number;
  internshipsList?: InternshipEntry[];

  // 5. Certifications
  certifications?: CertificationEntry[];

  // 6. Communication & Professional Experience (Self-reported)
  communicationProfile?: ProfessionalCommunicationProfile;

  // 7. Career Goal
  targetRole: string; // e.g. "AI/ML Engineer", "Full Stack Developer", "Cloud DevOps Engineer"
  preferredIndustry?: string; // e.g. "AI & Robotics", "FinTech", "Enterprise Cloud/SaaS"
  targetCompanies: string[]; // e.g. ["Google", "Microsoft", "Stripe", "Startups"]
  weeklyHours: number; // e.g. 15
  targetTimelineMonths: number; // e.g. 4
  careerGoalNote?: string;

  // Tracking metrics
  streakDays: number;
  totalStudyHours: number;
  lastStudiedDate?: string;
}

export type TaskCategory = 'Skill' | 'Project' | 'Theory' | 'DSA' | 'Tool' | 'Portfolio' | 'Networking' | 'Interview';

export interface RoadmapTask {
  id: string;
  title: string;
  completed: boolean;
  category: TaskCategory;
  resource?: string;
  estHours: number;
  completedAt?: string;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  description: string;
  durationWeeks: number;
  milestoneProject: string;
  projectDescription?: string;
  tasks: RoadmapTask[];
}

export interface CareerRoadmap {
  id: string;
  targetRole: string;
  course: string;
  branch: string;
  summary: string;
  readinessScore: number;
  skillGaps: string[];
  recommendedCertifications: string[];
  estimatedTimeToReadyMonths: number;
  createdAt: string;
  phases: RoadmapPhase[];
}

export type ConnectionType = 'Mentor' | 'Alumni' | 'Peer' | 'Recruiter';

export interface NetworkConnection {
  id: string;
  name: string;
  title: string;
  company: string;
  avatar: string;
  type: ConnectionType;
  branchBackground?: string;
  gradYear?: number;
  matchScore: number; // e.g. 95%
  matchReason: string;
  skills: string[];
  bio: string;
  rating?: number;
  reviewCount?: number;
  availableSlots?: string[];
  linkedinUrl?: string;
  githubUrl?: string;
  isConnected?: boolean;
}

export interface MentorshipSession {
  id: string;
  mentorId: string;
  mentorName: string;
  mentorRole: string;
  mentorCompany: string;
  mentorAvatar: string;
  topic: 'Resume Review' | 'Mock Technical Interview' | 'Roadmap & Career Strategy' | 'Project Architecture Guidance';
  date: string;
  timeSlot: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  meetingLink: string;
  studentNotes?: string;
  mentorFeedback?: string;
}

export type ApplicationStatus = 'Saved' | 'Applied' | 'Interviewing' | 'Offered' | 'Declined';

export interface InternshipOpportunity {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string; // "Remote", "Bangalore, India (Hybrid)", "San Francisco, CA"
  type: 'Summer 2026' | 'Winter 2026' | 'Off-Campus' | '6-Month Co-Op';
  stipend: string;
  duration: string; // "3 Months"
  deadline: string;
  requiredSkills: string[];
  description: string;
  openingsCount: number;
  interviewStages: string[];
  status: ApplicationStatus;
  appliedDate?: string;
  matchScore: number; // calculated relative to student skills
}

export interface StudyCircle {
  id: string;
  name: string;
  topic: string;
  membersCount: number;
  meetingFrequency: string; // e.g. "Every Saturday 6 PM"
  focusArea: string;
  lead: string;
  tags: string[];
  isJoined?: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  progressPercent: number;
}

export type NotificationType = 'daily_progress' | 'streak_alert' | 'milestone' | 'mentor' | 'system';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionLabel?: string;
  actionType?: 'log_progress' | 'view_roadmap' | 'view_mentors';
  urgent?: boolean;
}

export interface NotificationSettings {
  dailyReminderEnabled: boolean;
  reminderTime: string; // e.g. "20:00"
  browserPushEnabled: boolean;
  soundAlerts: boolean;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: string;
}


