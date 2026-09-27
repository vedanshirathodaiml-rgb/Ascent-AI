import { StudentProfile, CareerRoadmap, InternshipOpportunity } from '../types';

export interface CareerReadinessAssessmentData {
  overallScore: number;
  readinessLevel: string;
  technicalSkillsScore: number;
  projectsScore: number;
  dsaScore: number;
  communicationScore: number;
  interviewReadinessScore: number;
  certificationsScore: number;
  communicationIsSelfReported: boolean;
  communicationDisclaimer: string;
  strengths: { title: string; detail: string }[];
  skillGaps: { skill: string; priority: 'High' | 'Medium'; recommendation: string }[];
  areasNeedingImprovement: { area: string; advice: string }[];
  top3NextSteps: {
    number: number;
    title: string;
    description: string;
    actionLabel: string;
    category: 'Skill' | 'Project' | 'Interview' | 'Mentor';
    targetTab: 'roadmap' | 'network' | 'internships';
    actionQuery?: string;
  }[];
  explanation: string;
}

export function computeCareerReadinessAssessment(
  profile: StudentProfile,
  roadmap?: CareerRoadmap | null,
  internships: InternshipOpportunity[] = []
): CareerReadinessAssessmentData {
  const currentSkills = profile.currentSkills || [];
  const skillNamesLower = currentSkills.map(s => s.name.toLowerCase());
  const advancedSkills = currentSkills.filter(s => s.level === 'Advanced');
  const intermediateSkills = currentSkills.filter(s => s.level === 'Intermediate');

  // Milestone tracking from roadmap
  const phases = roadmap?.phases || [];
  const allTasks = phases.flatMap(p => p.tasks || []);
  const completedTasks = allTasks.filter(t => t.completed);
  const totalTasks = allTasks.length;
  const dsaCompletedCount = completedTasks.filter(t => t.category === 'DSA').length;
  const projectCompletedCount = completedTasks.filter(t => t.category === 'Project').length;
  const interviewCompletedCount = completedTasks.filter(t => t.category === 'Interview').length;

  // 1. Technical Skills score (out of 100)
  // Based on current skills, programming languages, and proficiencies
  let techPoints = 25;
  currentSkills.forEach(s => {
    if (s.level === 'Advanced') techPoints += 14;
    else if (s.level === 'Intermediate') techPoints += 9;
    else techPoints += 5;
  });
  if (profile.programmingLanguages && profile.programmingLanguages.length > 0) {
    techPoints += Math.min(18, profile.programmingLanguages.length * 6);
  }
  const technicalSkillsScore = Math.min(96, Math.max(35, techPoints));

  // 2. Projects & Practical Experience score (out of 100)
  // Evaluates actual student projects submitted + roadmap milestones
  const verifiedProjects = profile.projects || [];
  const explicitProjectCount = profile.projectCount ?? verifiedProjects.length;
  let projScore = 30;
  
  if (explicitProjectCount > 0) {
    projScore += Math.min(40, explicitProjectCount * 18);
  }
  // Bonus if projects include live/GitHub links or description depth
  const hasDetailedProjects = verifiedProjects.some(p => p.description && p.description.length > 20);
  if (hasDetailedProjects) projScore += 10;
  if (verifiedProjects.some(p => p.link)) projScore += 6;

  // Plus roadmap milestone project progress
  const projectMilestonesDone = phases.filter(p => p.tasks.some(t => t.category === 'Project' && t.completed)).length;
  projScore += (projectMilestonesDone * 10) + (projectCompletedCount * 5);
  if (profile.totalStudyHours > 30) projScore += 6;
  const projectsScore = Math.min(98, Math.max(30, projScore));

  // 3. DSA / Problem Solving score (out of 100)
  // Incorporates self-reported DSA level (Beginner/Intermediate/Advanced) + completed roadmap DSA tasks
  let dsaBase = 35;
  if (profile.dsaLevel === 'Advanced') dsaBase = 80;
  else if (profile.dsaLevel === 'Intermediate') dsaBase = 62;
  else if (profile.dsaLevel === 'Beginner') dsaBase = 44;
  else {
    const hasDsaSkill = skillNamesLower.some(s => s.includes('dsa') || s.includes('algorithm') || s.includes('leetcode') || s.includes('c++'));
    dsaBase = hasDsaSkill ? 52 : 36;
  }
  dsaBase += (dsaCompletedCount * 8);
  if (profile.streakDays >= 5) dsaBase += 8;
  const dsaScore = Math.min(95, Math.max(25, dsaBase));

  // 4. Communication & Professional Skills score (out of 100)
  // Self-reported communication and presentation indicators (explicitly non-objective)
  const comm = profile.communicationProfile;
  let commScore = 55;
  if (comm) {
    if (comm.selfAssessment === 'Advanced') commScore += 15;
    else if (comm.selfAssessment === 'Intermediate') commScore += 10;
    else commScore += 4;

    if (comm.presentationExperience === 'Regular') commScore += 12;
    else if (comm.presentationExperience === 'Some') commScore += 6;

    if (comm.publicSpeakingExperience === 'Regular') commScore += 10;
    else if (comm.publicSpeakingExperience === 'Some') commScore += 5;

    if (comm.mockInterviewExperience === 'Regular') commScore += 12;
    else if (comm.mockInterviewExperience === 'Some') commScore += 6;
  } else {
    if (profile.careerGoalNote && profile.careerGoalNote.length > 20) commScore += 10;
  }
  const communicationScore = Math.min(94, Math.max(45, commScore));

  // 5. Interview Readiness score (out of 100)
  // Evaluates actual internship experience + mock interview experience + applications
  const verifiedInternships = profile.internshipsList || [];
  const hasInternship = profile.hasInternshipExperience || verifiedInternships.length > 0;
  const internshipCount = profile.internshipCount ?? verifiedInternships.length;
  
  let interviewBase = 35;
  if (hasInternship && internshipCount > 0) {
    interviewBase += Math.min(35, internshipCount * 22);
  }
  if (comm?.mockInterviewExperience === 'Regular') interviewBase += 15;
  else if (comm?.mockInterviewExperience === 'Some') interviewBase += 8;

  const activeApplications = internships.filter(i => i.status !== 'Saved');
  const interviewingCount = internships.filter(i => i.status === 'Interviewing').length;
  interviewBase += (interviewCompletedCount * 10) + (activeApplications.length * 4) + (interviewingCount * 12);
  const interviewReadinessScore = Math.min(96, Math.max(25, interviewBase));

  // 6. Certifications & Continuous Learning score (out of 100)
  const userCerts = profile.certifications || [];
  let certBase = 35;
  if (userCerts.length > 0) {
    userCerts.forEach(c => {
      if (c.status === 'Completed') certBase += 20;
      else certBase += 10; // In Progress
    });
  }
  if (profile.totalStudyHours >= 20) certBase += 10;
  if (roadmap?.recommendedCertifications && roadmap.recommendedCertifications.length > 0) certBase += 8;
  const certificationsScore = Math.min(95, Math.max(30, certBase));

  // Overall Weighted Score
  // Technical (25%) + Projects (25%) + DSA (18%) + Interview (14%) + Communication (10%) + Certs (8%)
  const rawOverall = (
    technicalSkillsScore * 0.25 +
    projectsScore * 0.25 +
    dsaScore * 0.18 +
    interviewReadinessScore * 0.14 +
    communicationScore * 0.10 +
    certificationsScore * 0.08
  );
  const overallScore = Math.round(rawOverall);

  // Level mapping
  let readinessLevel = 'Emerging Explorer';
  if (overallScore >= 80) readinessLevel = 'Job & Internship Ready';
  else if (overallScore >= 65) readinessLevel = 'Advancing Practitioner';
  else if (overallScore >= 50) readinessLevel = 'Foundational Developer';

  // Dynamic Strengths based on actual student inputs
  const strengths: { title: string; detail: string }[] = [];

  // Project strength
  if (verifiedProjects.length > 0) {
    const topProj = verifiedProjects[0];
    strengths.push({
      title: `Hands-on Project Portfolio (${verifiedProjects.length} built)`,
      detail: `Created "${topProj.title}" using ${topProj.technologies.slice(0, 3).join(', ')}.`
    });
  }

  // Internship strength
  if (hasInternship && verifiedInternships.length > 0) {
    const topIntern = verifiedInternships[0];
    strengths.push({
      title: `Prior Industry Experience: ${topIntern.role}`,
      detail: `${topIntern.company ? `${topIntern.company} • ` : ''}${topIntern.domain} (${topIntern.duration}).`
    });
  } else if (advancedSkills.length > 0) {
    strengths.push({
      title: `Advanced Competence in ${advancedSkills.map(s => s.name).join(', ')}`,
      detail: 'Demonstrated high-tier mastery in core technical stack.'
    });
  }

  // Certifications strength
  const completedCerts = userCerts.filter(c => c.status === 'Completed');
  if (completedCerts.length > 0) {
    strengths.push({
      title: `Industry Credential: ${completedCerts[0].name}`,
      detail: `Issued by ${completedCerts[0].issuingOrganization} in ${completedCerts[0].domain}.`
    });
  } else if (profile.cgpa) {
    strengths.push({
      title: `Strong Academic Track: CGPA ${profile.cgpa}`,
      detail: `${profile.course} in ${profile.branch} (${profile.currentYear}).`
    });
  }

  // Study streak strength
  if (profile.streakDays >= 3) {
    strengths.push({
      title: `${profile.streakDays}-Day Consistent Study Discipline`,
      detail: `Logged ${profile.totalStudyHours} total hours of deliberate practice.`
    });
  } else {
    strengths.push({
      title: `Committed to ${profile.weeklyHours}h/week Study Target`,
      detail: `Targeting ${profile.targetRole} in ${profile.preferredIndustry || 'Tech'}.`
    });
  }

  // Dynamic Skill Gaps based on target role and missing stack
  const targetLower = (profile.targetRole || '').toLowerCase();
  const skillGaps: { skill: string; priority: 'High' | 'Medium'; recommendation: string }[] = [];

  const checkGap = (keyword: string, skillName: string, priority: 'High' | 'Medium', rec: string) => {
    if (!skillNamesLower.some(s => s.includes(keyword))) {
      skillGaps.push({ skill: skillName, priority, recommendation: rec });
    }
  };

  // Evaluate DSA gap if student reported Beginner or lacks DSA
  if (profile.dsaLevel === 'Beginner') {
    skillGaps.push({
      skill: 'DSA Problem Solving (Arrays, Trees, Graphs)',
      priority: 'High',
      recommendation: 'Elevate from Beginner to Intermediate by solving 20 LeetCode Mediums before screening interviews.'
    });
  }

  if (targetLower.includes('ai') || targetLower.includes('ml') || targetLower.includes('machine learning')) {
    checkGap('deploy', 'MLOps & Model Deployment (Docker/FastAPI)', 'High', 'Recruiters prioritize candidates with live API endpoints');
    checkGap('vector', 'Vector Databases & RAG Pipelines', 'Medium', 'Modern industry benchmark for GenAI workflows');
    checkGap('sql', 'Advanced SQL & Data Pipelines', 'Medium', 'Essential for query optimization on enterprise datasets');
  } else if (targetLower.includes('full stack') || targetLower.includes('web') || targetLower.includes('frontend') || targetLower.includes('backend')) {
    checkGap('docker', 'Containerization & Docker', 'High', 'Standard industry requirement for microservices deployment');
    checkGap('system design', 'System Design & Scalability Basics', 'High', 'Key differentiator in technical interviews');
    checkGap('ci/cd', 'CI/CD & Cloud Deployment', 'Medium', 'Automating test and build pipelines on cloud platforms');
  } else {
    checkGap('docker', 'Cloud & Container Technologies', 'High', 'Standard deployment infrastructure');
    checkGap('testing', 'Unit Testing & CI/CD Pipelines', 'Medium', 'Code quality and maintainability in production');
  }

  // Ensure roadmap gaps are incorporated if available
  if (roadmap?.skillGaps && roadmap.skillGaps.length > 0) {
    roadmap.skillGaps.forEach(rg => {
      if (!skillGaps.some(g => g.skill.toLowerCase() === rg.toLowerCase())) {
        skillGaps.push({
          skill: rg,
          priority: 'High',
          recommendation: `Recommended by AI Roadmap for ${profile.targetRole}`
        });
      }
    });
  }

  // Areas Needing Improvement
  const areasNeedingImprovement: { area: string; advice: string }[] = [];
  if (dsaScore < 70) {
    areasNeedingImprovement.push({
      area: 'Data Structures & Algorithmic Problem Solving',
      advice: 'Target 3-4 LeetCode medium problems weekly on Arrays, Trees, and Sliding Window.'
    });
  }
  if (projectsScore < 70 || verifiedProjects.length < 2) {
    areasNeedingImprovement.push({
      area: 'Production-Grade Portfolio Capstone',
      advice: 'Build and deploy at least 2 full-stack/applied projects with live URLs and GitHub documentation.'
    });
  }
  if (!hasInternship) {
    areasNeedingImprovement.push({
      area: 'Hands-on Industry Internship Exposure',
      advice: 'Apply to early-career internship listings and secure alumni referrals to bridge zero-work-history gap.'
    });
  }
  if (comm?.mockInterviewExperience === 'None') {
    areasNeedingImprovement.push({
      area: 'Mock Technical & Behavioral Interview Practice',
      advice: 'Self-reported no prior mock interviews. Book a session with an industry mentor to simulate live pressure.'
    });
  }

  // Top 3 Personalized Next Steps
  const top3NextSteps = [
    {
      number: 1,
      title: skillGaps[0] ? `Bridge Priority Gap: ${skillGaps[0].skill}` : 'Master Core DSA Algorithms',
      description: skillGaps[0]?.recommendation || 'Complete 10 focused problem patterns on Trees, Graphs, and HashMaps.',
      actionLabel: 'View Curated Tasks',
      category: 'Skill' as const,
      targetTab: 'roadmap' as const,
      actionQuery: `How do I best bridge my skill gap in "${skillGaps[0]?.skill || 'Data Structures'}" for a ${profile.targetRole} role? What are the key patterns to master?`
    },
    {
      number: 2,
      title: verifiedProjects.length > 0
        ? `Deploy & Polish "${verifiedProjects[0].title}" for Recruiters`
        : `Build & Deploy Capstone Project for ${profile.targetRole}`,
      description: 'Add automated tests, Docker containerization, a live demo link, and a comprehensive README.',
      actionLabel: 'Open Roadmap',
      category: 'Project' as const,
      targetTab: 'roadmap' as const,
      actionQuery: `What are the exact architectural requirements, testing setups, and README structures recruiters look for in a ${profile.targetRole} capstone project?`
    },
    {
      number: 3,
      title: comm?.mockInterviewExperience === 'None'
        ? 'Schedule First Mock Technical Interview with a Mentor'
        : 'Connect with a Mentor in ' + (profile.preferredIndustry || 'Target Industry'),
      description: 'Practice articulating project architecture, receive resume feedback, and request internship referrals.',
      actionLabel: 'Browse Mentors',
      category: 'Mentor' as const,
      targetTab: 'network' as const,
      actionQuery: `How should I structure my 45-minute 1-on-1 mentorship session for mock interview practice as a ${profile.course} student targeting ${profile.targetRole}?`
    }
  ];

  const projectSummary = verifiedProjects.length > 0 ? `${verifiedProjects.length} projects recorded` : 'no projects listed yet';
  const internshipSummary = hasInternship ? 'prior internship experience' : 'no prior internship';
  const certSummary = userCerts.length > 0 ? `${userCerts.length} certifications` : '0 certifications';
  
  const explanation = `Your readiness score of ${overallScore}/100 is grounded in your actual credentials: ${profile.course} in ${profile.branch}${profile.cgpa ? ` (CGPA: ${profile.cgpa})` : ''}, ${projectSummary}, ${internshipSummary}, and ${certSummary}. DSA proficiency is self-reported as ${profile.dsaLevel || 'Intermediate'}. Professional communication is self-reported (${comm?.selfAssessment || 'Intermediate'} level, ${comm?.mockInterviewExperience || 'Some'} mock interview experience). To reach the 80+ "Job Ready" tier for ${profile.targetRole}, prioritize bridging ${skillGaps[0]?.skill || 'core gaps'} and validating your skills through mentorship mock rounds.`;

  return {
    overallScore,
    readinessLevel,
    technicalSkillsScore,
    projectsScore,
    dsaScore,
    communicationScore,
    interviewReadinessScore,
    certificationsScore,
    communicationIsSelfReported: true,
    communicationDisclaimer: 'Communication and presentation metrics are self-reported by the student; not an objectively certified assessment.',
    strengths: strengths.slice(0, 3),
    skillGaps: skillGaps.slice(0, 4),
    areasNeedingImprovement: areasNeedingImprovement.slice(0, 3),
    top3NextSteps,
    explanation
  };
}
