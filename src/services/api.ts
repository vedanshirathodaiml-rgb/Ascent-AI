import confetti from 'canvas-confetti';
import { StudentProfile, CareerRoadmap, NetworkConnection } from '../types';

export function triggerConfetti() {
  confetti({
    particleCount: 75,
    spread: 70,
    origin: { y: 0.65 },
    colors: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899']
  });
}

export function triggerMilestoneCelebration() {
  const duration = 2.5 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#3b82f6', '#10b981', '#6366f1']
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#f59e0b', '#ec4899', '#8b5cf6']
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

export async function generateRoadmapAPI(
  profile: Partial<StudentProfile>,
  customPrompt?: string
): Promise<CareerRoadmap> {
  const skillNames = (profile.currentSkills || []).map(s => typeof s === 'string' ? s : s.name);
  
  try {
    const res = await fetch('/api/ai/generate-roadmap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        course: profile.course,
        branch: profile.branch,
        cgpa: profile.cgpa,
        currentSkills: skillNames,
        programmingLanguages: profile.programmingLanguages,
        dsaLevel: profile.dsaLevel,
        aimlLevel: profile.aimlLevel,
        targetRole: profile.targetRole,
        preferredIndustry: profile.preferredIndustry,
        careerGoal: customPrompt || profile.careerGoalNote,
        availableHoursPerWeek: profile.weeklyHours,
        projects: profile.projects,
        internships: profile.internshipsList,
        certifications: profile.certifications,
        communicationProfile: profile.communicationProfile
      })
    });

    if (!res.ok) {
      throw new Error(`Server returned ${res.status}`);
    }

    const data = await res.json();
    return {
      ...data,
      id: `roadmap-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
  } catch (err) {
    console.warn('Using client-side dynamic roadmap generator:', err);
    return generateFallbackRoadmap(profile);
  }
}

export async function askCareerAdvisorAPI(
  question: string,
  profile: StudentProfile
): Promise<string> {
  try {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question,
        studentProfile: {
          name: profile.name,
          course: profile.course,
          branch: profile.branch,
          cgpa: profile.cgpa,
          targetRole: profile.targetRole,
          preferredIndustry: profile.preferredIndustry,
          currentSkills: profile.currentSkills.map(s => s.name),
          programmingLanguages: profile.programmingLanguages,
          dsaLevel: profile.dsaLevel,
          projectsCount: profile.projects?.length || 0,
          projects: profile.projects?.map(p => p.title),
          hasInternship: profile.hasInternshipExperience,
          internships: profile.internshipsList?.map(i => `${i.role} at ${i.company || i.domain}`),
          certifications: profile.certifications?.map(c => `${c.name} (${c.status})`),
          communicationSelfReport: profile.communicationProfile
        }
      })
    });

    if (!res.ok) throw new Error('Failed to fetch AI advice');
    const data = await res.json();
    return data.reply;
  } catch (err) {
    return `For your path from ${profile.branch} towards becoming a ${profile.targetRole}:
1. Leverage your core foundations in ${profile.currentSkills.slice(0, 2).map(s => s.name).join(' and ') || 'programming'}.
2. Focus on shipping 1 comprehensive, deployed capstone project with clear documentation.
3. Solve 2-3 LeetCode problems daily for pattern recognition (targeting ${profile.dsaLevel || 'Intermediate'} level).
4. Schedule a session with an Ascent alumni mentor who has transitioned from a similar branch!`;
  }
}

export async function generateIcebreakerAPI(
  mentor: NetworkConnection,
  profile: StudentProfile,
  topic: string
): Promise<string> {
  try {
    const res = await fetch('/api/ai/icebreaker', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mentorName: mentor.name,
        mentorRole: mentor.title,
        mentorCompany: mentor.company,
        sessionGoal: topic,
        studentProfile: {
          course: profile.course,
          branch: profile.branch,
          targetRole: profile.targetRole,
          currentSkills: profile.currentSkills.map(s => s.name)
        }
      })
    });

    if (!res.ok) throw new Error('Failed to generate message');
    const data = await res.json();
    return data.icebreaker;
  } catch (err) {
    return `Hi ${mentor.name}, I am a ${profile.course} student majoring in ${profile.branch}. I follow your work at ${mentor.company} and would deeply value 20 minutes of your guidance on ${topic} as I prepare for my upcoming internship applications. Thank you for supporting students!`;
  }
}

function generateFallbackRoadmap(profile: Partial<StudentProfile>): CareerRoadmap {
  const role = profile.targetRole || 'Software Engineer';
  const branch = profile.branch || 'Computer Science';
  const course = profile.course || 'B.Tech';

  return {
    id: `roadmap-${Date.now()}`,
    targetRole: role,
    course,
    branch,
    createdAt: new Date().toISOString(),
    readinessScore: 48,
    estimatedTimeToReadyMonths: profile.targetTimelineMonths || 4,
    summary: `Structured step-by-step career path aligning your ${branch} foundations towards becoming a high-impact ${role}. Designed for practical skills, portfolio depth, and interview readiness.`,
    skillGaps: [
      'Advanced Production Frameworks',
      'System Architecture & Scaling',
      'Automated CI/CD & Cloud Deployment',
      'Interview Problem Solving Patterns'
    ],
    recommendedCertifications: [
      'Cloud Associate Certification (AWS / Google Cloud)',
      'Industry-recognized Specialization for ' + role
    ],
    phases: [
      {
        id: 'phase-1',
        title: 'Phase 1: Core Fundamentals & Development Environment',
        description: `Establish strong mastery of fundamental languages and tools tailored to ${branch}.`,
        durationWeeks: 4,
        milestoneProject: 'Interactive CLI / Utility application with clean modular architecture.',
        tasks: [
          { id: 'f-1-1', title: 'Deep dive into language syntax, memory management, and OOP/FP paradigms', completed: false, category: 'Skill', estHours: 14 },
          { id: 'f-1-2', title: 'Data Structures: Arrays, Strings, HashMaps, Two Pointers', completed: false, category: 'DSA', estHours: 16 },
          { id: 'f-1-3', title: 'Git & GitHub collaboration, semantic versioning, and branch workflows', completed: false, category: 'Tool', estHours: 6 }
        ]
      },
      {
        id: 'phase-2',
        title: 'Phase 2: Applied Architecture & Core Stack',
        description: `Build real-world systems for ${role} with industry-standard libraries and APIs.`,
        durationWeeks: 6,
        milestoneProject: 'End-to-end full-stack or domain system with database and automated tests.',
        tasks: [
          { id: 'f-2-1', title: 'Build and consume REST/GraphQL endpoints with authentication', completed: false, category: 'Skill', estHours: 18 },
          { id: 'f-2-2', title: 'Database schema design, queries, relations, and caching strategies', completed: false, category: 'Skill', estHours: 14 },
          { id: 'f-2-3', title: 'Milestone project: Build and test end-to-end prototype', completed: false, category: 'Project', estHours: 20 }
        ]
      },
      {
        id: 'phase-3',
        title: 'Phase 3: Production Hardening, Cloud & DevOps',
        description: 'Take your project to production with containerization, monitoring, and performance audits.',
        durationWeeks: 4,
        milestoneProject: 'Live deployed cloud application with automated CI/CD and metrics telemetry.',
        tasks: [
          { id: 'f-3-1', title: 'Containerize application with Docker and write multi-stage builds', completed: false, category: 'Tool', estHours: 12 },
          { id: 'f-3-2', title: 'System design principles: Scalability, Latency, and Trade-offs', completed: false, category: 'Theory', estHours: 15 },
          { id: 'f-3-3', title: 'Open source exploration: Submit an issue or PR to a popular repo', completed: false, category: 'Portfolio', estHours: 8 }
        ]
      },
      {
        id: 'phase-4',
        title: 'Phase 4: Resume Polish, Mock Interviews & Applications',
        description: 'Prepare for recruiter screens, behavioral rounds, and live coding evaluations.',
        durationWeeks: 4,
        milestoneProject: 'Comprehensive GitHub portfolio and 10+ submitted internship applications.',
        tasks: [
          { id: 'f-4-1', title: 'Tailor 1-page resume highlighting metrics and impact', completed: false, category: 'Portfolio', estHours: 6 },
          { id: 'f-4-2', title: 'Practice 40 top interview questions for ' + role, completed: false, category: 'Interview', estHours: 20 },
          { id: 'f-4-3', title: 'Conduct mock interviews with an Ascent mentor', completed: false, category: 'Networking', estHours: 6 }
        ]
      }
    ]
  };
}

export interface TaskBreakdownResult {
  whyItMatters: string;
  actionPlan: string[];
  miniProject: string;
  interviewQuestion: string;
}

export async function breakdownTaskAPI(
  taskTitle: string,
  targetRole: string,
  studentMajor: string
): Promise<TaskBreakdownResult> {
  const res = await fetch('/api/ai/task-breakdown', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ taskTitle, targetRole, studentMajor })
  });
  if (!res.ok) throw new Error('Failed to break down task');
  return res.json();
}

