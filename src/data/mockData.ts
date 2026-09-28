import { 
  StudentProfile, 
  CareerRoadmap, 
  NetworkConnection, 
  InternshipOpportunity, 
  StudyCircle, 
  AchievementBadge,
  MentorshipSession 
} from '../types';

export const EMPTY_STUDENT_PROFILE: StudentProfile = {
  id: 'new-student',
  name: '',
  email: '',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  college: '',
  bio: '',
  course: '',
  branch: '',
  currentYear: '',
  targetGraduationYear: new Date().getFullYear() + 2,
  cgpa: '',
  currentSkills: [],
  programmingLanguages: [],
  dsaLevel: 'Beginner',
  aimlLevel: 'None',
  projectCount: 0,
  projects: [],
  hasInternshipExperience: false,
  internshipCount: 0,
  internshipsList: [],
  certifications: [],
  communicationProfile: {
    presentationExperience: 'None',
    publicSpeakingExperience: 'None',
    mockInterviewExperience: 'None',
    selfAssessment: 'Beginner'
  },
  targetRole: '',
  preferredIndustry: '',
  targetCompanies: [],
  weeklyHours: 12,
  targetTimelineMonths: 6,
  careerGoalNote: '',
  streakDays: 0,
  totalStudyHours: 0,
  lastStudiedDate: undefined
};

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  id: 'student-1',
  name: 'Mr Bean',
  email: 'mr.bean@university.edu',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  
  // 1. Academic Information
  course: 'B.Tech',
  branch: 'Artificial Intelligence & Machine Learning',
  currentYear: '3rd Year (6th Semester)',
  targetGraduationYear: 2026,
  cgpa: '8.8 / 10',

  // 2. Technical Skills
  currentSkills: [
    { name: 'Python', level: 'Intermediate', category: 'Language' },
    { name: 'Machine Learning Foundations', level: 'Intermediate', category: 'AI/ML' },
    { name: 'SQL', level: 'Beginner', category: 'Database' },
    { name: 'Data Analysis (Pandas/NumPy)', level: 'Intermediate', category: 'Data' },
    { name: 'Git & GitHub', level: 'Intermediate', category: 'Tool' },
    { name: 'C++', level: 'Intermediate', category: 'DSA' }
  ],
  programmingLanguages: ['Python', 'C++', 'SQL'],
  dsaLevel: 'Intermediate',
  aimlLevel: 'Intermediate',

  // 3. Project Experience
  projectCount: 2,
  projects: [
    {
      id: 'proj-1',
      title: 'Multimodal Medical Diagnosis Assistant',
      description: 'Built a lightweight vision-language classifier using PyTorch and FastAPI to analyze chest X-ray scans with Grad-CAM visual heatmaps.',
      technologies: ['Python', 'PyTorch', 'FastAPI', 'OpenCV'],
      link: 'https://github.com/mrbean/medical-ai-diagnosis'
    },
    {
      id: 'proj-2',
      title: 'Automated Student Career Roadmap Synthesizer',
      description: 'End-to-end web service integrating Gemini API and vector embeddings for personalized tech syllabus generation.',
      technologies: ['TypeScript', 'React', 'Node.js', 'Google GenAI'],
      link: 'https://github.com/mrbean/ascent-career-ai'
    }
  ],

  // 4. Internship Experience
  hasInternshipExperience: true,
  internshipCount: 1,
  internshipsList: [
    {
      id: 'intern-1',
      role: 'Machine Learning Research Intern',
      company: 'DataCorp Labs',
      domain: 'Computer Vision & Natural Language Processing',
      duration: '2 Months (Summer 2025)'
    }
  ],

  // 5. Certifications
  certifications: [
    {
      id: 'cert-1',
      name: 'Deep Learning Specialization',
      issuingOrganization: 'DeepLearning.AI / Coursera',
      domain: 'Neural Networks & Deep Learning',
      status: 'Completed'
    },
    {
      id: 'cert-2',
      name: 'Google Cloud Certified Cloud Digital Leader',
      issuingOrganization: 'Google Cloud',
      domain: 'Cloud Architecture & Infrastructure',
      status: 'In Progress'
    }
  ],

  // 6. Communication & Professional Experience (Self-reported)
  communicationProfile: {
    presentationExperience: 'Some',
    publicSpeakingExperience: 'Some',
    mockInterviewExperience: 'Some',
    selfAssessment: 'Intermediate'
  },

  // 7. Career Goal
  targetRole: 'AI/ML Engineer',
  preferredIndustry: 'Artificial Intelligence & Robotics',
  targetCompanies: ['Google', 'Microsoft', 'NVIDIA', 'Scale AI', 'Amazon'],
  weeklyHours: 16,
  targetTimelineMonths: 4,
  careerGoalNote: 'Aiming to crack a competitive Summer/Fall 2026 AI/ML or Applied Scientist internship, build a production RAG application, and master PyTorch & ML system design.',
  streakDays: 8,
  totalStudyHours: 54,
  lastStudiedDate: new Date().toISOString().split('T')[0]
};

export const POPULAR_BRANCHES = [
  'Artificial Intelligence & Machine Learning',
  'Computer Science & Engineering',
  'Data Science & Analytics',
  'Information Technology',
  'Electronics & Communication Engineering',
  'Electrical & Electronics Engineering',
  'Mechanical Engineering',
  'Robotics & Automation',
  'UI/UX & Human Computer Interaction',
  'Computer Applications (BCA / MCA)'
];

export const POPULAR_TARGET_ROLES = [
  'AI/ML Engineer',
  'Full Stack Web Developer',
  'Frontend Engineer (React/TypeScript)',
  'Backend & Distributed Systems Engineer',
  'Data Scientist & Analytics Specialist',
  'Cloud & DevOps Engineer (AWS/GCP)',
  'UI/UX & Product Designer',
  'Cybersecurity & Pen-Testing Analyst',
  'Embedded Systems & IoT Engineer',
  'Mobile App Developer (React Native/Flutter)'
];

export const POPULAR_SKILL_SUGGESTIONS = [
  'Python', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Node.js',
  'PyTorch', 'TensorFlow', 'Scikit-Learn', 'SQL', 'PostgreSQL', 'MongoDB',
  'Docker', 'Kubernetes', 'AWS', 'Google Cloud', 'Linux', 'Git & GitHub',
  'Data Structures & Algorithms', 'C++', 'Java', 'Figma', 'System Design',
  'REST APIs', 'FastAPI', 'Pandas', 'NumPy', 'Tailwind CSS', 'GraphQL'
];

export const EMPTY_CAREER_ROADMAP: CareerRoadmap = {
  id: 'roadmap-empty',
  targetRole: 'Career Aspirant',
  course: 'Your Degree',
  branch: 'Your Major',
  createdAt: new Date().toISOString(),
  readinessScore: 0,
  estimatedTimeToReadyMonths: 6,
  summary: 'Complete your student profile credentials to generate your personalized step-by-step career curriculum and readiness milestones.',
  skillGaps: ['Add your skills and select a target role to analyze gaps'],
  recommendedCertifications: [],
  phases: []
};

export const INITIAL_ROADMAP: CareerRoadmap = {
  id: 'roadmap-aiml-1',
  targetRole: 'AI/ML Engineer',
  course: 'B.Tech',
  branch: 'Artificial Intelligence & Machine Learning',
  createdAt: new Date().toISOString(),
  readinessScore: 56,
  estimatedTimeToReadyMonths: 4,
  summary: 'Engineered specifically for your AI & ML branch curriculum. This roadmap bridges your core Python & ML foundations into production-grade deep learning, transformer architectures, vector databases, and MLOps deployment.',
  skillGaps: [
    'PyTorch & Deep Neural Architectures',
    'Transformer Fine-Tuning & Vector RAG Systems',
    'Model Deployment with FastAPI & Docker',
    'ML System Design (Feature Store, Low-latency Inference)'
  ],
  recommendedCertifications: [
    'DeepLearning.AI: Deep Learning Specialization (Coursera)',
    'Google Cloud Certified: Associate Cloud Engineer / Machine Learning Engineer',
    'Hugging Face Deep RL & Transformers Certification'
  ],
  phases: [
    {
      id: 'phase-1',
      title: 'Phase 1: Advanced ML Algorithms & Robust Pipelines',
      description: 'Strengthen mathematical foundations, feature engineering, and cross-validated ensemble models using scikit-learn and XGBoost.',
      durationWeeks: 4,
      milestoneProject: 'Interactive Predictive Analytics Engine with Automated EDA and Model Explainability (SHAP).',
      projectDescription: 'Build an end-to-end Python pipeline analyzing customer churn or financial risk with hyperparameter search and interactive Streamlit UI.',
      tasks: [
        {
          id: 'p1-t1',
          title: 'Implement Custom Cross-Validation & Imbalanced Data Strategies (SMOTE, Focal Loss)',
          completed: true,
          category: 'Skill',
          resource: 'Scikit-Learn Documentation on Imbalanced Classification',
          estHours: 10,
          completedAt: '2026-09-20'
        },
        {
          id: 'p1-t2',
          title: 'Master XGBoost, LightGBM, and Gradient Boosted Trees parameter tuning',
          completed: true,
          category: 'Skill',
          resource: 'Kaggle Master Guide to Ensembling',
          estHours: 12,
          completedAt: '2026-09-22'
        },
        {
          id: 'p1-t3',
          title: 'Build and deploy Streamlit/Gradio web dashboard for real-time model inference',
          completed: true,
          category: 'Project',
          resource: 'Streamlit Official Tutorial & Cloud Hosting',
          estHours: 14,
          completedAt: '2026-09-25'
        },
        {
          id: 'p1-t4',
          title: 'Practice 20 medium LeetCode algorithms in Python (Sliding Window, Heaps, Dynamic Programming)',
          completed: false,
          category: 'DSA',
          resource: 'NeetCode 150 Core List',
          estHours: 16
        }
      ]
    },
    {
      id: 'phase-2',
      title: 'Phase 2: Deep Learning Foundations & PyTorch Mastery',
      description: 'Transition from tabular ML to Deep Learning. Build CNNs, RNNs, and custom PyTorch training loops from scratch.',
      durationWeeks: 4,
      milestoneProject: 'Multi-Modal Computer Vision / Audio Classifier trained and evaluated on custom PyTorch dataset.',
      projectDescription: 'Implement custom PyTorch neural networks with learning rate schedulers, TensorBoard telemetry, and mixed-precision acceleration.',
      tasks: [
        {
          id: 'p2-1',
          title: 'PyTorch Tensors, Autograd, custom Dataset and DataLoader implementation',
          completed: false,
          category: 'Skill',
          resource: 'PyTorch Deep Learning 60-Minute Blitz',
          estHours: 15
        },
        {
          id: 'p2-2',
          title: 'Transfer Learning with Pretrained Vision Models (ResNet, EfficientNet, ViT)',
          completed: false,
          category: 'Skill',
          resource: 'Torchvision Models and Pretrained Weights Guide',
          estHours: 12
        },
        {
          id: 'p2-3',
          title: 'Experiment tracking with Weights & Biases (W&B) for loss curves and metrics',
          completed: false,
          category: 'Tool',
          resource: 'Weights & Biases ML Experimentation Quickstart',
          estHours: 6
        },
        {
          id: 'p2-4',
          title: 'Milestone Capstone: Deploy PyTorch model as a containerized REST API with FastAPI',
          completed: false,
          category: 'Project',
          resource: 'FastAPI Production Serving for Machine Learning',
          estHours: 18
        }
      ]
    },
    {
      id: 'phase-3',
      title: 'Phase 3: Transformers, Generative AI & Vector RAG Systems',
      description: 'Harness state-of-the-art LLMs, embedding models, vector search, and build intelligent agentic retrieval systems.',
      durationWeeks: 5,
      milestoneProject: 'Enterprise Documentation RAG Assistant with Gemini API, Vector DB, and Grounded Evaluation.',
      projectDescription: 'Construct a production retrieval pipeline with hybrid search, re-ranking, source citation verification, and streaming responses.',
      tasks: [
        {
          id: 'p3-1',
          title: 'Understand Transformer Attention Mechanisms (Self-Attention, Cross-Attention, Positional Encoding)',
          completed: false,
          category: 'Theory',
          resource: 'The Illustrated Transformer by Jay Alammar',
          estHours: 12
        },
        {
          id: 'p3-2',
          title: 'Build a Vector Search Engine using ChromaDB / Pinecone and OpenAI/Gemini Embeddings',
          completed: false,
          category: 'Skill',
          resource: 'Vector Database Architecture & Distance Metrics Guide',
          estHours: 14
        },
        {
          id: 'p3-3',
          title: 'Develop an Agentic Assistant with function calling, tool use, and memory using Gemini API',
          completed: false,
          category: 'Project',
          resource: 'Google GenAI TypeScript / Python Cookbook',
          estHours: 20
        },
        {
          id: 'p3-4',
          title: 'Evaluate RAG hallucination and retrieval precision using Ragas / TruLens framework',
          completed: false,
          category: 'Tool',
          resource: 'Automated Evaluation Metrics for RAG Pipelines',
          estHours: 10
        }
      ]
    },
    {
      id: 'phase-4',
      title: 'Phase 4: MLOps, Portfolio Showcase & Interview Preparation',
      description: 'Package your projects for recruiters, run technical mock interviews with mentors, and land internship offers.',
      durationWeeks: 4,
      milestoneProject: 'Production GitHub Portfolio with live demos, architecture diagrams, and benchmark writeups.',
      projectDescription: 'A polished technical showcase demonstrating clean code, CI/CD automated testing, Docker containers, and published articles.',
      tasks: [
        {
          id: 'p4-1',
          title: 'Dockerize ML apps & configure GitHub Actions for continuous automated testing',
          completed: false,
          category: 'Tool',
          resource: 'GitHub Actions CI/CD for Python Projects',
          estHours: 10
        },
        {
          id: 'p4-2',
          title: 'Master ML System Design: Recommendation systems, search ranking, and low-latency serving',
          completed: false,
          category: 'Interview',
          resource: 'Machine Learning System Design Interview (Alex Xu)',
          estHours: 18
        },
        {
          id: 'p4-3',
          title: 'Conduct 2 technical mock interviews with an Ascent Industry Mentor',
          completed: false,
          category: 'Networking',
          resource: 'Ascent Mentorship Booking Hub',
          estHours: 6
        },
        {
          id: 'p4-4',
          title: 'Submit 15 targeted internship applications with tailored cover notes and portfolio links',
          completed: false,
          category: 'Portfolio',
          resource: 'Ascent Internship Portal Tracker',
          estHours: 12
        }
      ]
    }
  ]
};

export const MOCK_CONNECTIONS: NetworkConnection[] = [
  {
    id: 'conn-1',
    name: 'Dr. Priya Sundaram',
    title: 'Senior Staff Machine Learning Engineer',
    company: 'Google DeepMind',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    type: 'Mentor',
    branchBackground: 'Computer Science (2018 grad)',
    matchScore: 98,
    matchReason: 'Top Match: Directly mentors students in AI/ML, PyTorch architectures, and research internships at Google.',
    skills: ['PyTorch', 'Transformers', 'Large Language Models', 'Distributed Training', 'Research Publications'],
    bio: 'Passionate about mentoring early-career engineers and university students breaking into AI. Previously interned at Microsoft Research before joining DeepMind.',
    rating: 4.95,
    reviewCount: 42,
    availableSlots: ['Wed 5:00 PM', 'Sat 11:00 AM', 'Sun 4:00 PM'],
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    isConnected: true
  },
  {
    id: 'conn-2',
    name: 'Rohan Mehra',
    title: 'Applied AI & Platform Engineer',
    company: 'NVIDIA',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    type: 'Mentor',
    branchBackground: 'Electronics & Communication (ECE) - transitioned to AI!',
    matchScore: 95,
    matchReason: 'Transition Specialist: Graduated from ECE, self-taught ML algorithms, and landed NVIDIA GPU software engineering role.',
    skills: ['CUDA', 'C++', 'TensorRT', 'PyTorch', 'Model Optimization', 'System Design'],
    bio: 'Happy to review resumes, debug project architectures, and guide students from non-pure CS backgrounds on how to prove their technical prowess.',
    rating: 4.9,
    reviewCount: 38,
    availableSlots: ['Thu 6:30 PM', 'Fri 4:00 PM', 'Sat 2:00 PM'],
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    isConnected: false
  },
  {
    id: 'conn-3',
    name: 'Ananya Sharma',
    title: 'Incoming ML Software Intern (Alumni)',
    company: 'Microsoft',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    type: 'Alumni',
    branchBackground: 'AI & Data Science (Class of 2025)',
    gradYear: 2025,
    matchScore: 94,
    matchReason: 'Same Branch Alumni: Cracked off-campus Microsoft internship through open-source projects and cold networking.',
    skills: ['Python', 'Azure AI', 'FastAPI', 'DSA in Python', 'Resume Optimization'],
    bio: 'Freshly went through the university internship cycle. Happy to share my exact interview prep sheets, Microsoft interview rounds breakdown, and resume templates!',
    rating: 5.0,
    reviewCount: 19,
    availableSlots: ['Tue 7:00 PM', 'Sun 10:00 AM'],
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    isConnected: true
  },
  {
    id: 'conn-4',
    name: 'Devansh Kulkarni',
    title: 'Senior Software Engineer & Tech Lead',
    company: 'Stripe',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    type: 'Mentor',
    branchBackground: 'Information Technology',
    matchScore: 89,
    matchReason: 'Expert in Backend, Scalable Architecture, and High-Bar Technical Coding Interviews.',
    skills: ['System Design', 'PostgreSQL', 'Distributed Systems', 'Go', 'API Design'],
    bio: 'Conducts 50+ candidate interviews every year. Can provide brutally honest mock interview feedback and clean architecture reviews.',
    rating: 4.88,
    reviewCount: 64,
    availableSlots: ['Mon 8:00 PM', 'Sat 5:30 PM'],
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    isConnected: false
  },
  {
    id: 'conn-5',
    name: 'Sarah Chen',
    title: 'University Talent Partner & Tech Recruiter',
    company: 'Scale AI',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    type: 'Recruiter',
    matchScore: 92,
    matchReason: 'Actively sourcing students for Summer/Fall 2026 AI Evaluation & Machine Learning Intern roles.',
    skills: ['Campus Recruitment', 'Resume Screening', 'Technical Sourcing', 'Interview Prep'],
    bio: 'I recruit the brightest engineering students across the globe. Always excited to connect with ambitious builders with strong GitHub repositories.',
    availableSlots: ['Fri 11:00 AM', 'Fri 3:00 PM'],
    linkedinUrl: 'https://linkedin.com',
    isConnected: false
  },
  {
    id: 'conn-6',
    name: 'Tanmay Bhattacharya',
    title: 'Student & Peer Lead (Class of 2026)',
    company: 'Lead @ Open Source AI Club',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    type: 'Peer',
    branchBackground: 'Computer Science (3rd Year)',
    matchScore: 90,
    matchReason: 'Active Study Peer: Currently working on a multi-agent open source project and seeking study buddies.',
    skills: ['LangChain', 'FastAPI', 'React', 'PyTorch', 'Vector DBs'],
    bio: 'Building in public! Looking for co-contributors for our hackathon project on multimodal medical analysis.',
    linkedinUrl: 'https://linkedin.com',
    githubUrl: 'https://github.com',
    isConnected: true
  }
];

export const INITIAL_INTERNSHIPS: InternshipOpportunity[] = [
  {
    id: 'intern-1',
    title: 'Machine Learning & Applied AI Intern',
    company: 'Google',
    logo: 'https://www.google.com/favicon.ico',
    location: 'Bangalore, India (Hybrid) / Mountain View, CA',
    type: 'Summer 2026',
    stipend: '$7,200/mo (₹1,25,000/mo)',
    duration: '12 - 14 Weeks',
    deadline: 'Oct 30, 2026',
    requiredSkills: ['Python', 'Machine Learning Foundations', 'PyTorch', 'Data Structures & Algorithms', 'SQL'],
    description: 'Collaborate with researchers and software engineers to develop production ML models powering Search, Workspace, or Cloud AI. You will write robust code, run large-scale model experiments, and present findings to leadership.',
    openingsCount: 15,
    interviewStages: ['Online Assessment (DSA)', 'Technical Round 1 (Algorithms)', 'Technical Round 2 (ML Concepts & Coding)', 'Host Matching Fit'],
    status: 'Interviewing',
    appliedDate: '2026-09-18',
    matchScore: 88
  },
  {
    id: 'intern-2',
    title: 'AI Research & Platform Engineering Intern',
    company: 'NVIDIA',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=80&auto=format&fit=crop&q=80',
    location: 'Pune / Hyderabad (Hybrid) / Santa Clara, CA',
    type: 'Summer 2026',
    stipend: '$6,800/mo (₹1,10,000/mo)',
    duration: '3 Months',
    deadline: 'Nov 15, 2026',
    requiredSkills: ['Python', 'C++', 'PyTorch', 'CUDA', 'Data Structures & Algorithms'],
    description: 'Work on cutting-edge deep learning acceleration, LLM inference kernels, and GPU workload optimization for enterprise AI models.',
    openingsCount: 8,
    interviewStages: ['Resume Shortlisting', 'Coding Round (C++/Python DSA)', 'System Architecture & CUDA / ML fundamentals', 'Managerial Interview'],
    status: 'Applied',
    appliedDate: '2026-09-22',
    matchScore: 82
  },
  {
    id: 'intern-3',
    title: 'Generative AI & Full-Stack Product Intern',
    company: 'Scale AI',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=80&auto=format&fit=crop&q=80',
    location: 'San Francisco, CA (Remote Friendly)',
    type: 'Winter 2026',
    stipend: '$5,500/mo (₹85,000/mo)',
    duration: '4 Months',
    deadline: 'Nov 30, 2026',
    requiredSkills: ['Python', 'SQL', 'Git & GitHub', 'REST APIs', 'FastAPI'],
    description: 'Build data curation tools, automated evaluation pipelines, and fine-tuning harnesses for frontier LLM models.',
    openingsCount: 6,
    interviewStages: ['Take-home AI project', 'Live Technical Pairing', 'Cultural Alignment'],
    status: 'Saved',
    matchScore: 92
  },
  {
    id: 'intern-4',
    title: 'Software Development Engineering Intern (SDE)',
    company: 'Amazon',
    logo: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=80&auto=format&fit=crop&q=80',
    location: 'Bangalore / Seattle (Hybrid)',
    type: 'Summer 2026',
    stipend: '$6,500/mo (₹1,00,000/mo)',
    duration: '10 Weeks',
    deadline: 'Dec 05, 2026',
    requiredSkills: ['C++', 'Python', 'Data Structures & Algorithms', 'Git & GitHub', 'SQL'],
    description: 'Design and implement customer-facing software features, participate in code reviews, and build services operating at Amazon global scale.',
    openingsCount: 25,
    interviewStages: ['OA1 (Debugging & Code)', 'OA2 (Work Simulation & Leadership Principles)', 'Final Round (2x 45-min Technical Coding)'],
    status: 'Saved',
    matchScore: 86
  },
  {
    id: 'intern-5',
    title: 'Data & Analytics Engineering Intern',
    company: 'Stripe',
    logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=80&auto=format&fit=crop&q=80',
    location: 'Remote',
    type: 'Summer 2026',
    stipend: '$7,000/mo',
    duration: '12 Weeks',
    deadline: 'Nov 10, 2026',
    requiredSkills: ['SQL', 'Python', 'Data Analysis (Pandas/NumPy)', 'Git & GitHub'],
    description: 'Analyze millions of global transactions, optimize fraud detection models, and build automated reporting pipelines.',
    openingsCount: 4,
    interviewStages: ['Take-home SQL & Python Challenge', 'Architecture & Data Modeling Call', 'Executive Review'],
    status: 'Saved',
    matchScore: 95
  }
];

export const INITIAL_STUDY_CIRCLES: StudyCircle[] = [
  {
    id: 'circle-1',
    name: 'PyTorch & Paper Reading Club',
    topic: 'Deep Learning & Multimodal Transformers',
    membersCount: 48,
    meetingFrequency: 'Saturdays at 6:00 PM IST',
    focusArea: 'Reading NeurIPS/ICLR papers and replicating PyTorch implementations from scratch.',
    lead: 'Dr. Priya Sundaram & Tanmay B.',
    tags: ['PyTorch', 'Transformers', 'Paper Review', 'AI Research'],
    isJoined: true
  },
  {
    id: 'circle-2',
    name: 'NeetCode 150 Sprint & Mock Pairing',
    topic: 'Data Structures & Algorithms for SDE/AI Interviews',
    membersCount: 112,
    meetingFrequency: 'Tuesdays & Thursdays 8:00 PM IST',
    focusArea: 'Pair programming daily LeetCode medium questions, explaining Big-O tradeoffs, and simulated interview pacing.',
    lead: 'Ananya Sharma (Incoming MSFT)',
    tags: ['LeetCode', 'DSA', 'Mock Interviews', 'C++', 'Python'],
    isJoined: true
  },
  {
    id: 'circle-3',
    name: 'Full Stack & LLM App Builders',
    topic: 'GenAI Production Architecture',
    membersCount: 65,
    meetingFrequency: 'Sundays at 11:00 AM IST',
    focusArea: 'Building production web apps with React 19, TypeScript, Vector DBs, and Gemini API.',
    lead: 'Devansh Kulkarni',
    tags: ['React', 'FastAPI', 'Gemini API', 'Docker'],
    isJoined: false
  }
];

export const INITIAL_SESSIONS: MentorshipSession[] = [
  {
    id: 'sess-1',
    mentorId: 'conn-1',
    mentorName: 'Dr. Priya Sundaram',
    mentorRole: 'Senior Staff ML Engineer',
    mentorCompany: 'Google DeepMind',
    mentorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    topic: 'Resume Review',
    date: '2026-09-30',
    timeSlot: '5:00 PM - 5:45 PM',
    status: 'Upcoming',
    meetingLink: 'https://meet.google.com/abc-ment-xyz',
    studentNotes: 'Seeking targeted feedback on framing my RAG capstone project and highlighting my math & ML fundamentals for Google summer internship applications.'
  },
  {
    id: 'sess-2',
    mentorId: 'conn-3',
    mentorName: 'Ananya Sharma',
    mentorRole: 'Incoming ML Software Intern',
    mentorCompany: 'Microsoft',
    mentorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    topic: 'Roadmap & Career Strategy',
    date: '2026-09-24',
    timeSlot: '7:00 PM - 7:30 PM',
    status: 'Completed',
    meetingLink: 'https://meet.google.com/def-ment-uvw',
    studentNotes: 'Discussed transitioning university coursework to industry-grade GitHub projects. Recommended NeetCode 150 and focusing on PyTorch custom datasets.',
    mentorFeedback: 'Vedanshi has a very solid grasp of core ML metrics. Strongly recommend adding a live deployed URL and Dockerfile to the RAG repo before applying.'
  }
];

export const INITIAL_ACHIEVEMENTS: AchievementBadge[] = [
  {
    id: 'ach-1',
    title: 'Roadmap Pioneer',
    description: 'Personalized credentials set & first phase initialized',
    icon: 'Compass',
    unlocked: true,
    unlockedAt: '2026-09-15',
    progressPercent: 100
  },
  {
    id: 'ach-2',
    title: 'First Milestone Master',
    description: 'Completed at least 3 core tasks in your tailored roadmap',
    icon: 'CheckCircle2',
    unlocked: true,
    unlockedAt: '2026-09-24',
    progressPercent: 100
  },
  {
    id: 'ach-3',
    title: 'Network Navigator',
    description: 'Connected with 3+ industry mentors or alumni',
    icon: 'Users',
    unlocked: true,
    unlockedAt: '2026-09-25',
    progressPercent: 100
  },
  {
    id: 'ach-4',
    title: 'Study Streak Champion',
    description: 'Maintained an active 7-day study check-in streak',
    icon: 'Flame',
    unlocked: true,
    unlockedAt: '2026-09-26',
    progressPercent: 100
  },
  {
    id: 'ach-5',
    title: 'Internship Ready 80+',
    description: 'Achieve an overall Career Readiness Score above 80%',
    icon: 'Briefcase',
    unlocked: false,
    progressPercent: 70
  },
  {
    id: 'ach-6',
    title: 'Mock Interview Ace',
    description: 'Complete 2 mock technical interviews with mentors',
    icon: 'Award',
    unlocked: false,
    progressPercent: 50
  }
];
