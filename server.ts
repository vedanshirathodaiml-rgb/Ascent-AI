import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    })
  : null;

// Helper to sanitize JSON response from Gemini
function cleanJsonResponse(text: string): string {
  let cleaned = text.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '');
  }
  return cleaned.trim();
}

// Fallback roadmap generator if Gemini is unavailable
function getProceduralRoadmap(course: string, branch: string, currentSkills: string[], targetRole: string) {
  const roleLower = targetRole.toLowerCase();
  const isDataOrAI = roleLower.includes('ai') || roleLower.includes('ml') || roleLower.includes('data') || roleLower.includes('machine learning');
  const isWeb = roleLower.includes('web') || roleLower.includes('frontend') || roleLower.includes('full stack') || roleLower.includes('backend') || roleLower.includes('software');
  const isDevOps = roleLower.includes('devops') || roleLower.includes('cloud') || roleLower.includes('site reliability');
  const isDesign = roleLower.includes('ui') || roleLower.includes('ux') || roleLower.includes('product design');
  const isEmbedded = roleLower.includes('embedded') || roleLower.includes('iot') || roleLower.includes('vlsi') || roleLower.includes('hardware');

  let phases = [];

  if (isDataOrAI) {
    phases = [
      {
        id: 'phase-1',
        title: 'Phase 1: Mathematical Foundations & Programming Core',
        description: `Bridge your ${branch} background with key Linear Algebra, Multivariable Calculus, Probability, and Python programming fundamentals.`,
        durationWeeks: 4,
        tasks: [
          { id: 't1-1', title: 'Master Python for Data Science (NumPy, Pandas, Vectorization)', completed: false, category: 'Skill', resource: 'Official NumPy & Pandas Documentation', estHours: 14 },
          { id: 't1-2', title: 'Calculus & Linear Algebra for ML (Gradients, Eigenvectors, Matrix Decompositions)', completed: false, category: 'Theory', resource: '3Blue1Brown Essence of Linear Algebra', estHours: 12 },
          { id: 't1-3', title: 'Data Cleaning & Exploratory Data Analysis (EDA) on Kaggle', completed: false, category: 'Practice', resource: 'Kaggle Datasets & Micro-courses', estHours: 10 },
          { id: 't1-4', title: 'Git & Version Control best practices for experiments', completed: false, category: 'Tool', resource: 'GitHub Skills interactive guide', estHours: 4 }
        ],
        milestoneProject: 'Interactive Exploratory Data Analysis dashboard with automated insights and visualizations.'
      },
      {
        id: 'phase-2',
        title: 'Phase 2: Classical Machine Learning & Feature Engineering',
        description: 'Implement regression, classification, clustering, ensemble algorithms (XGBoost, Random Forests) and evaluation metrics.',
        durationWeeks: 5,
        tasks: [
          { id: 't2-1', title: 'Scikit-Learn Mastery: Pipelines, Cross-Validation, Hyperparameter Tuning', completed: false, category: 'Skill', resource: 'Scikit-Learn User Guide', estHours: 16 },
          { id: 't2-2', title: 'Feature Selection, Scaling, Imputation and Handling Imbalanced Datasets', completed: false, category: 'Skill', resource: 'Feature Engineering for ML book notes', estHours: 8 },
          { id: 't2-3', title: 'Build End-to-End Predictor: Customer Churn / House Price with REST API', completed: false, category: 'Project', resource: 'FastAPI + Streamlit deployment tutorial', estHours: 18 },
          { id: 't2-4', title: 'Model Interpretability with SHAP and LIME', completed: false, category: 'Theory', resource: 'Interpretable Machine Learning guide', estHours: 6 }
        ],
        milestoneProject: 'End-to-end ML prediction service containerized with Docker and published with an interactive UI.'
      },
      {
        id: 'phase-3',
        title: 'Phase 3: Deep Learning, PyTorch & Modern LLMs / GenAI',
        description: 'Grasp Neural Networks, CNNs, Transformers, Vector Databases, and building Retrieval-Augmented Generation (RAG) applications.',
        durationWeeks: 6,
        tasks: [
          { id: 't3-1', title: 'PyTorch Fundamentals: Tensors, Autograd, Custom Datasets & Training Loops', completed: false, category: 'Skill', resource: 'Deep Learning with PyTorch: A 60 Minute Blitz', estHours: 18 },
          { id: 't3-2', title: 'Transformer Architecture: Attention Mechanism, Tokenization, BERT/GPT', completed: false, category: 'Theory', resource: 'The Illustrated Transformer by Jay Alammar', estHours: 12 },
          { id: 't3-3', title: 'Build a Production RAG System with Gemini API, LangChain & ChromaDB', completed: false, category: 'Project', resource: 'Google GenAI Documentation & Cookbook', estHours: 20 },
          { id: 't3-4', title: 'Model Evaluation, Latency Optimization and Guardrails', completed: false, category: 'Skill', resource: 'LLM Evaluation & Benchmarking Handbook', estHours: 10 }
        ],
        milestoneProject: 'Enterprise Document Knowledge Assistant using Gemini Flash, Semantic Search, and citations.'
      },
      {
        id: 'phase-4',
        title: 'Phase 4: MLOps, Portfolio & Technical Interview Readiness',
        description: 'Package your projects for recruiters, practice ML system design, and master live coding challenges.',
        durationWeeks: 4,
        tasks: [
          { id: 't4-1', title: 'Model Deployment & CI/CD with Docker, GitHub Actions and Cloud Run', completed: false, category: 'Tool', resource: 'Docker for Data Science & ML', estHours: 14 },
          { id: 't4-2', title: 'ML System Design: Recommendation Engines & Real-time Inference', completed: false, category: 'Interview', resource: 'Machine Learning System Design Interview Guide', estHours: 15 },
          { id: 't4-3', title: 'Polish GitHub READMEs, Video Demos, and 1-Page Targeted Resume', completed: false, category: 'Portfolio', resource: 'Tech Resume Guide & STAR Method', estHours: 8 },
          { id: 't4-4', title: 'Schedule 2 Mock Technical Interviews with a Mentorship Match', completed: false, category: 'Networking', resource: 'Ascent Mentorship Hub', estHours: 6 }
        ],
        milestoneProject: 'Production-ready GitHub Portfolio with live deployed URLs, comprehensive documentation, and performance benchmarks.'
      }
    ];
  } else if (isDesign) {
    phases = [
      {
        id: 'phase-1',
        title: 'Phase 1: Design Principles & Figma Mastery',
        description: `Foundation in visual hierarchy, typography, color theory, accessibility, and professional component design.`,
        durationWeeks: 4,
        tasks: [
          { id: 't1-1', title: 'Deep dive into Figma: Auto-layout, Variables, Design Systems & Components', completed: false, category: 'Tool', resource: 'Figma Config Workshops & Figma Community Files', estHours: 15 },
          { id: 't1-2', title: 'Design Thinking & User Research Methods (Surveys, Personas, Journey Maps)', completed: false, category: 'Theory', resource: 'Nielsen Norman Group UX Articles', estHours: 10 },
          { id: 't1-3', title: 'Design Accessibility (WCAG 2.2 AA standards, contrast, screen readers)', completed: false, category: 'Skill', resource: 'WebAIM Color Contrast & Accessibility Guide', estHours: 8 },
          { id: 't1-4', title: 'UI Redesign Case Study of an existing student campus app', completed: false, category: 'Project', resource: 'Case Study Blueprint Template', estHours: 14 }
        ],
        milestoneProject: 'Complete Campus Hub mobile app design system and interactive prototype in Figma.'
      },
      {
        id: 'phase-2',
        title: 'Phase 2: Interaction Design, Prototyping & Usability Testing',
        description: 'Build realistic micro-interactions, conduct moderated usability sessions, and synthesize user feedback.',
        durationWeeks: 5,
        tasks: [
          { id: 't2-1', title: 'Advanced Prototyping: Interactive components, smart animate, scrolling overlays', completed: false, category: 'Tool', resource: 'Figma Advanced Prototyping Guide', estHours: 12 },
          { id: 't2-2', title: 'Usability Testing: Run 5 user tests with students and document findings', completed: false, category: 'Practice', resource: 'Just Enough Research by Erika Hall', estHours: 10 },
          { id: 't2-3', title: 'Design Handoff & Developer Collaboration (Tokens, Specs, Tailwind mapping)', completed: false, category: 'Skill', resource: 'Design Systems Field Guide', estHours: 8 }
        ],
        milestoneProject: 'Validated Multi-platform Product Prototype tested with 5 real users.'
      },
      {
        id: 'phase-3',
        title: 'Phase 3: Portfolio Storytelling & Industry Review',
        description: 'Craft 2 comprehensive case studies, build a custom portfolio website, and rehearse whiteboard design challenges.',
        durationWeeks: 4,
        tasks: [
          { id: 't3-1', title: 'Write in-depth problem-to-solution case studies with metrics', completed: false, category: 'Portfolio', resource: 'Best UX Portfolios of the Year directory', estHours: 16 },
          { id: 't3-2', title: 'Whiteboard Design Challenge practice (e.g. Design an ATM for kids)', completed: false, category: 'Interview', resource: 'Solving Product Design Exercises handbook', estHours: 10 },
          { id: 't3-3', title: 'Connect with a Design Mentor on Ascent for Portfolio Critique', completed: false, category: 'Networking', resource: 'Ascent Mentorship Booking', estHours: 4 }
        ],
        milestoneProject: 'Published UX/Product Design Portfolio with live interactive prototypes.'
      }
    ];
  } else {
    // Default Web / Software Engineering / General Tech Roadmap
    phases = [
      {
        id: 'phase-1',
        title: 'Phase 1: Core CS Fundamentals & Modern Development Toolchain',
        description: `Strengthen fundamental programming, Data Structures & Algorithms, and Git workflow tailored for ${course} (${branch}).`,
        durationWeeks: 4,
        tasks: [
          { id: 't1-1', title: 'Master Core Language Essentials (TypeScript / Python / Java / Modern JS)', completed: false, category: 'Skill', resource: 'JavaScript.info & TypeScript Handbook', estHours: 14 },
          { id: 't1-2', title: 'Data Structures: Arrays, Strings, HashMaps, Two Pointers, Stacks/Queues', completed: false, category: 'DSA', resource: 'NeetCode 150 Core Roadmap', estHours: 16 },
          { id: 't1-3', title: 'Git & GitHub Collaboration: Feature Branches, PRs, Merge Conflicts', completed: false, category: 'Tool', resource: 'GitHub Professional Workflow Guide', estHours: 6 },
          { id: 't1-4', title: 'Linux Terminal & Shell Scripting Basics', completed: false, category: 'Skill', resource: 'The Missing Semester of Your CS Education (MIT)', estHours: 6 }
        ],
        milestoneProject: 'Interactive CLI or full-featured utility app published with clean Git commit history.'
      },
      {
        id: 'phase-2',
        title: 'Phase 2: Modern Frontend & Backend Architectural Mastery',
        description: 'Build production-grade web applications with modern component architecture, state management, and robust APIs.',
        durationWeeks: 6,
        tasks: [
          { id: 't2-1', title: 'React 19 & Tailwind CSS: Hooks, Performance, Custom Component Systems', completed: false, category: 'Frontend', resource: 'Official React Documentation & Patterns', estHours: 18 },
          { id: 't2-2', title: 'Backend REST & GraphQL APIs: Node.js/Express, Auth (JWT/OAuth), Middleware', completed: false, category: 'Backend', resource: 'Full Stack Open & Express Best Practices', estHours: 18 },
          { id: 't2-3', title: 'Databases: Relational (PostgreSQL) vs NoSQL (MongoDB), Indexing & Schemas', completed: false, category: 'Database', resource: 'Use The Index, Luke! & Prisma/Drizzle docs', estHours: 12 },
          { id: 't2-4', title: 'Build Full-Stack App: Real-Time Collaborative Workspace or SaaS tool', completed: false, category: 'Project', resource: 'Architecture blueprint & clean code guide', estHours: 22 }
        ],
        milestoneProject: 'Full-stack web application with authentication, database persistence, and automated tests.'
      },
      {
        id: 'phase-3',
        title: 'Phase 3: System Design, Cloud Deployment & DevOps',
        description: 'Understand scalable system architecture, caching, microservices, containerization with Docker, and CI/CD pipelines.',
        durationWeeks: 4,
        tasks: [
          { id: 't3-1', title: 'Containerization: Dockerize full-stack application and write multi-stage builds', completed: false, category: 'Tool', resource: 'Docker Deep Dive & Best Practices', estHours: 10 },
          { id: 't3-2', title: 'System Design Basics: Caching (Redis), Load Balancers, CDN, Rate Limiting', completed: false, category: 'Architecture', resource: 'System Design Primer on GitHub', estHours: 14 },
          { id: 't3-3', title: 'Cloud Deployment (GCP / AWS / Vercel) with CI/CD GitHub Actions', completed: false, category: 'DevOps', resource: 'GitHub Actions Continuous Deployment Guide', estHours: 10 },
          { id: 't3-4', title: 'Open Source Contribution: Submit your first PR to an active repository', completed: false, category: 'Portfolio', resource: 'First Contributions repo & Good First Issues', estHours: 8 }
        ],
        milestoneProject: 'Automated CI/CD pipeline deploying a containerized application to the cloud.'
      },
      {
        id: 'phase-4',
        title: 'Phase 4: Internship Applications, Networking & Technical Interviews',
        description: 'Fine-tune your resume with impact metrics, conduct mock interviews with industry mentors, and apply strategically.',
        durationWeeks: 4,
        tasks: [
          { id: 't4-1', title: 'Curate 3 pinned high-impact projects on GitHub with live demos & documentation', completed: false, category: 'Portfolio', resource: 'Project Showcase Checklist', estHours: 8 },
          { id: 't4-2', title: 'DSA Sprint: Dynamic Programming, Trees & Graphs (50 target problems)', completed: false, category: 'DSA', resource: 'Blind 75 & LeetCode study plan', estHours: 20 },
          { id: 't4-3', title: 'Schedule 2 Mock Technical & Behavioral Interviews with Ascent Mentors', completed: false, category: 'Networking', resource: 'Ascent Mentorship Hub', estHours: 5 },
          { id: 't4-4', title: 'Apply to 15+ curated internship positions using personalized outreach', completed: false, category: 'Internship', resource: 'Ascent Internship Tracker', estHours: 10 }
        ],
        milestoneProject: 'Secured internship interview calls with a verified readiness score exceeding 85%.'
      }
    ];
  }

  const skillGaps = [
    'System Design Foundations',
    'Production CI/CD & Testing',
    'Performance Optimization & Benchmarking',
    'Collaborative Git PR Workflows'
  ].filter(s => !currentSkills.some(cs => cs.toLowerCase().includes(s.toLowerCase().slice(0, 4))));

  const recommendedCertifications = [
    'AWS Certified Cloud Practitioner or GCP Associate Cloud Engineer',
    'DeepLearning.AI / Coursera Specialization in ' + targetRole,
    'Meta / Google Professional Certificate'
  ];

  const estimatedTimeToReadyMonths = 3.5;

  return {
    targetRole,
    course,
    branch,
    currentSkills,
    readinessScore: Math.min(85, Math.max(30, 20 + currentSkills.length * 9)),
    summary: `Tailored roadmap engineered for a ${course} student in ${branch} targeting the role of ${targetRole}. This plan leverages your existing foundations in ${currentSkills.slice(0, 3).join(', ') || 'computer science'} and systematically bridges critical industry gaps over a 16-18 week structured journey.`,
    skillGaps,
    recommendedCertifications,
    estimatedTimeToReadyMonths,
    phases
  };
}

// API Route: Generate Personalized Roadmap
app.post('/api/ai/generate-roadmap', async (req, res) => {
  try {
    const { 
      course, 
      branch, 
      cgpa, 
      currentSkills, 
      programmingLanguages,
      dsaLevel,
      aimlLevel,
      targetRole, 
      preferredIndustry,
      careerGoal, 
      availableHoursPerWeek,
      projects,
      internships,
      certifications,
      communicationProfile
    } = req.body;

    if (!targetRole) {
      return res.status(400).json({ error: 'Target role is required' });
    }

    if (!ai) {
      const fallback = getProceduralRoadmap(course || 'B.Tech', branch || 'Computer Science', currentSkills || [], targetRole);
      return res.json(fallback);
    }

    const projectSummary = Array.isArray(projects) && projects.length > 0
      ? projects.map((p: any) => `${p.title || 'Project'} (${(p.technologies || []).join(', ')})`).join('; ')
      : 'None provided yet';

    const internshipSummary = Array.isArray(internships) && internships.length > 0
      ? internships.map((i: any) => `${i.role || 'Intern'} at ${i.company || i.domain || 'Tech'} (${i.duration || 'N/A'})`).join('; ')
      : 'No prior formal internship';

    const certSummary = Array.isArray(certifications) && certifications.length > 0
      ? certifications.map((c: any) => `${c.name || 'Cert'} by ${c.issuingOrganization || 'Org'} (${c.status || 'Completed'})`).join('; ')
      : 'None listed';

    const commSummary = communicationProfile
      ? `Self-reported: presentation=${communicationProfile.presentationExperience || 'Some'}, publicSpeaking=${communicationProfile.publicSpeakingExperience || 'Some'}, mockInterviews=${communicationProfile.mockInterviewExperience || 'Some'}, selfRating=${communicationProfile.selfAssessment || 'Intermediate'}`
      : 'Standard communication baseline';

    const prompt = `
You are a senior principal engineer, technical career coach, and university mentorship director.
Generate a comprehensive, highly personalized career roadmap for a student with the following profile:
- Degree / Course: ${course || 'B.Tech'}
- Branch / Major: ${branch || 'Computer Science'}
- Academic CGPA: ${cgpa || 'Not specified'}
- Current Skills: ${(currentSkills || []).join(', ') || 'Basic programming'}
- Programming Languages: ${(programmingLanguages || []).join(', ') || 'General programming'}
- Self-Reported DSA Level: ${dsaLevel || 'Intermediate'}
- AI/ML Knowledge Level: ${aimlLevel || 'N/A'}
- Target Role to Become: ${targetRole}
- Preferred Industry/Domain: ${preferredIndustry || 'General Technology'}
- Existing Projects: ${projectSummary}
- Internship Experience: ${internshipSummary}
- Certifications: ${certSummary}
- Communication & Professional Practice (Self-Reported): ${commSummary}
- Specific Career Goal / Dream: ${careerGoal || 'Secure a high-paying internship & convert to full-time'}
- Available Hours Per Week: ${availableHoursPerWeek || 15} hours

Analyze the student's branch, academic rigor, project portfolio, prior internship experience, and current skill baseline.
Formulate a roadmap that takes their existing projects into account (do not suggest redundant beginner projects if they already built something similar) and directly bridges their missing skill gaps.
Return ONLY valid JSON matching this exact structure (no markdown fences, just raw JSON):
{
  "targetRole": "${targetRole}",
  "course": "${course || 'B.Tech'}",
  "branch": "${branch || 'Computer Science'}",
  "currentSkills": ${JSON.stringify(currentSkills || [])},
  "readinessScore": 55,
  "summary": "Detailed, encouraging 2-3 sentence overview analyzing how their branch transitions into this role, acknowledging their current projects/internships, and what will give them a competitive edge.",
  "skillGaps": ["Skill 1", "Skill 2", "Skill 3", "Skill 4"],
  "recommendedCertifications": ["Cert 1", "Cert 2"],
  "estimatedTimeToReadyMonths": 4,
  "phases": [
    {
      "id": "phase-1",
      "title": "Phase 1: Specific Name",
      "description": "Clear explanation of learning objectives",
      "durationWeeks": 4,
      "milestoneProject": "Concrete standout project title and description",
      "tasks": [
        {
          "id": "t1-1",
          "title": "Actionable task with specific libraries or concepts",
          "completed": false,
          "category": "Skill",
          "resource": "Specific recommended resource or book or tutorial",
          "estHours": 10
        }
      ]
    }
  ]
}

Ensure 4 distinct phases (Foundations, Core Applied Stack, Advanced/Production Systems, Internship & Interview Strategy), each containing 3 to 4 actionable tasks.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.3
      }
    });

    const text = response.text || '';
    const cleaned = cleanJsonResponse(text);
    const parsed = JSON.parse(cleaned);
    return res.json(parsed);
  } catch (err: any) {
    console.error('Error generating AI roadmap:', err?.message || err);
    // Graceful procedural fallback
    const { course, branch, currentSkills, targetRole } = req.body;
    const fallback = getProceduralRoadmap(course || 'B.Tech', branch || 'Computer Science', currentSkills || [], targetRole || 'Software Engineer');
    return res.json(fallback);
  }
});

// API Route: AI Career Guidance Chat
app.post('/api/ai/chat', async (req, res) => {
  try {
    const { question, studentProfile, chatHistory } = req.body;

    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    if (!ai) {
      return res.json({
        reply: `Here is advice for your path towards becoming a ${studentProfile?.targetRole || 'Tech Professional'}: Focus on building 2 high-quality projects showcasing depth, practice DSA daily for 45 minutes, and reach out to 3 alumni in your target field on LinkedIn or Ascent Mentorship. Your ${studentProfile?.branch || 'engineering'} background gives you great analytical thinking!`
      });
    }

    const systemInstruction = `You are a supportive, experienced engineering director and career mentor for university students on Ascent. The student's degree is ${studentProfile?.course || 'B.Tech'}, major is ${studentProfile?.branch || 'Computer Science'}${studentProfile?.cgpa ? ` (CGPA: ${studentProfile.cgpa})` : ''}, target role is ${studentProfile?.targetRole || 'Software Engineer'}, preferred industry is ${studentProfile?.preferredIndustry || 'Tech'}, current skills are ${(studentProfile?.currentSkills || []).join(', ')}, self-reported DSA level is ${studentProfile?.dsaLevel || 'Intermediate'}, projects built: ${(studentProfile?.projects || []).join('; ') || 'None provided yet'}, internships: ${(studentProfile?.internships || []).join('; ') || 'None yet'}, certifications: ${(studentProfile?.certifications || []).join('; ') || 'None'}. Give practical, actionable, highly motivating advice without corporate buzzwords. Keep responses structured with bullet points or step-by-step guidance.`;

    const contents = [
      { role: 'user' as const, parts: [{ text: `${systemInstruction}\n\nStudent Question: ${question}` }] }
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents,
      config: {
        temperature: 0.7
      }
    });

    return res.json({ reply: response.text || 'Keep pursuing your goals with steady progress!' });
  } catch (err: any) {
    console.error('Chat error:', err);
    return res.json({
      reply: 'Great question! In today\'s competitive internship market, standing out requires two things: a live deployed project with real users or clear technical depth, and proactive networking with senior engineers. Keep tracking your roadmap milestones!'
    });
  }
});

// API Route: Tailored Networking Icebreaker Message
app.post('/api/ai/icebreaker', async (req, res) => {
  try {
    const { mentorName, mentorRole, mentorCompany, studentProfile, sessionGoal } = req.body;

    if (!ai) {
      return res.json({
        icebreaker: `Hi ${mentorName}, I am a ${studentProfile?.course || 'B.Tech'} student majoring in ${studentProfile?.branch || 'CS'}. I noticed your impressive work as a ${mentorRole} at ${mentorCompany}. I am aspiring to become a ${studentProfile?.targetRole || mentorRole} and would deeply value a 15-minute chat or advice on ${sessionGoal || 'internship preparation and roadmap alignment'}. Thank you for your time!`
      });
    }

    const prompt = `Write a polite, professional, concise (60-80 words) outreach message from a university student to an industry mentor:
- Student: ${studentProfile?.course} (${studentProfile?.branch}), aspiring ${studentProfile?.targetRole}, skilled in ${(studentProfile?.currentSkills || []).slice(0, 3).join(', ')}
- Mentor: ${mentorName}, ${mentorRole} at ${mentorCompany}
- Purpose: ${sessionGoal || 'Mentorship session and internship guidance'}
Make it authentic, respectful of their time, and clear in its ask.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: { temperature: 0.6 }
    });

    return res.json({ icebreaker: response.text?.trim() || '' });
  } catch (err) {
    return res.json({
      icebreaker: `Hi ${req.body?.mentorName || 'Mentor'}, I'm an aspiring ${req.body?.studentProfile?.targetRole || 'engineer'} studying ${req.body?.studentProfile?.branch || 'Engineering'}. I'd love to connect and learn from your journey at ${req.body?.mentorCompany || 'your company'}!`
    });
  }
});

// API Route: AI Resume & ATS Scanner
app.post('/api/ai/resume-audit', async (req, res) => {
  try {
    const { resumeText, targetRole, studentMajor, currentSkills } = req.body;

    if (!resumeText || resumeText.trim().length < 20) {
      return res.status(400).json({ error: 'Please provide substantive resume content to analyze.' });
    }

    if (!ai) {
      return res.json({
        atsScore: 74,
        overallVerdict: `Your resume demonstrates good technical foundation for a ${targetRole || 'Software'} role, but needs stronger quantifiable metrics and standard ATS keyword density.`,
        strengths: [
          'Clear technical stack enumeration',
          'Good foundational computer science background',
          'Demonstrated project initiative'
        ],
        criticalGaps: [
          'Missing quantifiable metrics (percentages, latency improvements, user counts)',
          'Needs industry-standard keywords like CI/CD, unit testing, and system design'
        ],
        bulletImprovements: [
          {
            original: 'Worked on a web application for student management using React and Node.js.',
            improved: 'Architected full-stack portal with React 19 and Node.js, reducing load times by 38% and supporting 1,200+ active student sessions.',
            explanation: 'Applied Google XYZ format: Accomplished [X] measured by [Y] by doing [Z].'
          },
          {
            original: 'Responsible for building machine learning model for predictions.',
            improved: 'Trained XGBoost classification pipeline with 91.4% F1-score, optimizing feature selection to reduce inference latency from 180ms to 42ms.',
            explanation: 'Added specific model type, objective accuracy metric, and performance benchmark.'
          }
        ],
        recommendedKeywords: ['Docker', 'PostgreSQL', 'CI/CD Pipeline', 'RESTful APIs', 'Jest/Testing', 'System Design']
      });
    }

    const prompt = `You are a Principal Engineering Recruiter and ATS (Applicant Tracking System) Technical Auditor.
Evaluate the following student resume for the target role: "${targetRole || 'Software Engineer'}".
Student Major: "${studentMajor || 'Computer Science'}"
Current Skills Listed: "${(currentSkills || []).join(', ')}"

Resume Content:
${resumeText.slice(0, 4000)}

Audit the resume thoroughly against top tech industry standards (Google, Stripe, Meta hiring bars).
Return ONLY a valid JSON object matching this exact structure:
{
  "atsScore": 78,
  "overallVerdict": "2-3 sentence candid, executive assessment of their hireability for this specific role.",
  "strengths": ["Strength 1", "Strength 2", "Strength 3"],
  "criticalGaps": ["Gap 1 with specific fix", "Gap 2 with specific fix"],
  "bulletImprovements": [
    {
      "original": "A representative weak bullet from their text or typical student mistake",
      "improved": "High-impact rewrite following Google XYZ formula (Accomplished [X] as measured by [Y], by doing [Z])",
      "explanation": "Why this change catches a recruiter's eye"
    }
  ],
  "recommendedKeywords": ["Keyword1", "Keyword2", "Keyword3", "Keyword4", "Keyword5", "Keyword6"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.2
      }
    });

    const cleaned = cleanJsonResponse(response.text || '{}');
    const parsed = JSON.parse(cleaned);
    return res.json(parsed);
  } catch (err: any) {
    console.error('Resume audit error:', err);
    return res.status(500).json({
      error: 'Resume audit encountered an error. Please try again with slightly shorter text.'
    });
  }
});

// API Route: AI Mock Interview Simulator
app.post('/api/ai/mock-interview', async (req, res) => {
  try {
    const { targetRole, interviewType, studentAnswer, currentQuestion, history } = req.body;

    if (!ai) {
      if (!studentAnswer) {
        return res.json({
          question: `Let's start your ${interviewType || 'Technical'} interview for ${targetRole || 'Software Engineer'}. Can you explain how you would design an efficient caching strategy for an API that receives 10,000 requests per second with high read skew?`,
          tip: 'Focus on cache invalidation strategies (TTL vs write-through), LRU eviction, and cache stampede protection.'
        });
      } else {
        return res.json({
          score: 8,
          feedback: 'Solid explanation of Redis in-memory storage. You clearly understand hit/miss ratios. To reach senior level, mention distributed cache stampede mitigation (mutex locking or probabilistic early expiration).',
          modelAnswer: 'A production approach combines a multi-tier cache: local in-process cache (Guava/LRU) for hot keys, backed by distributed Redis clusters with consistent hashing. We prevent cache stampede using probabilistic early expiration (XFetch) or mutex locks during cache miss recalculation.',
          nextQuestion: 'Great! Moving to concurrency: How does Node.js handle I/O-bound operations under the hood, and what happens when the event loop threadpool is saturated?'
        });
      }
    }

    if (!studentAnswer) {
      // Generate a new initial interview question
      const prompt = `You are a Principal Technical Interviewer conducting a realistic mock interview for a university student aiming for: "${targetRole || 'Software Engineer'}".
Interview Category: "${interviewType || 'Technical & System Design'}".

Generate ONE challenging, realistic interview question suited for an entry-level to mid-level candidate.
Return ONLY valid JSON:
{
  "question": "The interview question statement",
  "tip": "A quick hint on what interviewers look for (e.g., edge cases, tradeoffs, STAR structure)"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7
        }
      });

      const cleaned = cleanJsonResponse(response.text || '{}');
      return res.json(JSON.parse(cleaned));
    } else {
      // Evaluate student answer and produce follow-up
      const prompt = `You are an elite Staff Engineer and Technical Interviewer evaluating a candidate's response.
Target Role: "${targetRole || 'Software Engineer'}"
Interview Type: "${interviewType || 'Technical'}"
Question Asked: "${currentQuestion}"
Candidate Answer: "${studentAnswer}"

Evaluate their response with tough but supportive technical rigor.
Return ONLY valid JSON:
{
  "score": 7, // integer out of 10
  "feedback": "2-3 sentences evaluating technical accuracy, structure, strengths, and what critical aspect they missed.",
  "modelAnswer": "Concise (60-90 words) exemplar answer demonstrating how an elite candidate would articulate this with crisp terminology and trade-offs.",
  "nextQuestion": "The next follow-up question or logical deep-dive question based on their response."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.4
        }
      });

      const cleaned = cleanJsonResponse(response.text || '{}');
      return res.json(JSON.parse(cleaned));
    }
  } catch (err: any) {
    console.error('Mock interview error:', err);
    return res.status(500).json({ error: 'Interview session error. Please try again.' });
  }
});

// API Route: AI Cover Letter & Cold Outreach Generator
app.post('/api/ai/cover-letter', async (req, res) => {
  try {
    const { company, role, studentProfile, keyRequirements } = req.body;

    if (!ai) {
      return res.json({
        emailSubject: `Application: ${role} - ${studentProfile?.name || 'Candidate'}`,
        coverLetter: `Dear Hiring Team at ${company},\n\nI am writing to express my enthusiastic interest in the ${role} position. As a ${studentProfile?.course || 'B.Tech'} student in ${studentProfile?.branch || 'Computer Science'}, I have developed strong practical skills in ${(studentProfile?.currentSkills || ['software engineering']).slice(0, 3).join(', ')}.\n\nMy hands-on experience building applied technical projects has prepared me to contribute directly to ${company}'s engineering objectives from day one. I would love the opportunity to discuss how my background aligns with your upcoming projects.\n\nSincerely,\n${studentProfile?.name || 'Applicant'}`,
        linkedInDM: `Hi! I noticed the ${role} opening at ${company}. As a ${studentProfile?.branch || 'CS'} student specializing in ${(studentProfile?.currentSkills || ['software engineering']).slice(0, 2).join(', ')}, I’d love to learn more about the team's engineering challenges and share how my recent project work could support your goals. Best, ${studentProfile?.name || 'Candidate'}`
      });
    }

    const prompt = `You are a career strategist. Write a high-converting, personalized internship cover letter and a concise LinkedIn recruiter DM for a university student.
Target Company: ${company}
Target Role: ${role}
Candidate Profile:
- Name: ${studentProfile?.name || 'Applicant'}
- Degree & Major: ${studentProfile?.course || 'B.Tech'} in ${studentProfile?.branch || 'Computer Science'}
- Key Skills: ${(studentProfile?.currentSkills || []).join(', ')}
- Notable Projects: ${(studentProfile?.projects || []).join('; ')}
- Preferred Industry: ${studentProfile?.preferredIndustry || 'Tech'}
- Specific Requirements Mentioned: ${keyRequirements || 'Not specified'}

Guidelines:
- No generic clichés like "I am a passionate hard worker". Focus on concrete technologies, engineering curiosity, and proactive delivery.
- Cover letter should be 180-220 words.
- LinkedIn message should be strictly under 75 words.

Return ONLY valid JSON:
{
  "emailSubject": "Compelling subject line with candidate name and role",
  "coverLetter": "Full formatted text of the cover letter with paragraphs",
  "linkedInDM": "Concise 60-75 word direct outreach message"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.5
      }
    });

    const cleaned = cleanJsonResponse(response.text || '{}');
    return res.json(JSON.parse(cleaned));
  } catch (err) {
    return res.status(500).json({ error: 'Failed to generate outreach materials.' });
  }
});

// API Route: AI Task Breakdown for Roadmap
app.post('/api/ai/task-breakdown', async (req, res) => {
  try {
    const { taskTitle, targetRole, studentMajor } = req.body;

    if (!ai) {
      return res.json({
        whyItMatters: `Mastering "${taskTitle}" is a core competency frequently evaluated during technical screenings for ${targetRole || 'engineering'} positions.`,
        actionPlan: [
          'Day 1: Read the official documentation and build a minimal hello-world prototype.',
          'Day 2: Implement a core feature with error handling, test cases, and edge validation.',
          'Day 3: Integrate with a database or frontend and push clean commits to GitHub.'
        ],
        miniProject: `Build a focused, standalone mini-tool demonstrating "${taskTitle}" and publish a clear README with architecture diagrams.`,
        interviewQuestion: `Can you explain the primary architectural trade-offs when implementing ${taskTitle} in a production environment?`
      });
    }

    const prompt = `You are a Senior Tech Lead and Mentor.
Break down this learning roadmap task for a student aspiring to become a "${targetRole || 'Software Engineer'}" (Major: ${studentMajor || 'Computer Science'}).

Task to Master: "${taskTitle}"

Provide actionable, zero-fluff guidance.
Return ONLY valid JSON:
{
  "whyItMatters": "1-2 sentences on why engineering managers look for this skill during technical interviews.",
  "actionPlan": [
    "Step 1 (Day 1-2): Specific concept to grasp and documentation to review",
    "Step 2 (Day 3-4): Practical implementation milestone",
    "Step 3 (Day 5): Verification, testing, and portfolio integration"
  ],
  "miniProject": "A concrete 1-day mini project to build to prove mastery",
  "interviewQuestion": "A real technical interview question asked about this exact concept"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.4
      }
    });

    const cleaned = cleanJsonResponse(response.text || '{}');
    return res.json(JSON.parse(cleaned));
  } catch (err) {
    return res.status(500).json({ error: 'Failed to break down task.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ascent Career Server running on port ${PORT}`);
  });
}

startServer();
