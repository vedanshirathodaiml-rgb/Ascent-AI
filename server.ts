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
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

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
