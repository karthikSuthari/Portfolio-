const BASE = import.meta.env.BASE_URL;

export const siteConfig = {
  canonicalUrl: 'https://karthiksuthari.github.io/Portfolio-/',
  title: 'Karthik Suthari | Computer Science Student & EventBridge Founder',
  description:
    'Portfolio of Karthik Suthari — pre-final-year Computer Science and Engineering student at CMR Engineering College, Hyderabad, founder of EventBridge (572 users, 15 events), and aspiring software engineer.',
  resumeUrl: `${BASE}Karthik_Suthari_Resume.pdf`,
  resumeFileName: 'Karthik_Suthari_Resume.pdf',
  resumeSizeLabel: '67 KB',
};

export const personalInfo = {
  name: 'Karthik Suthari',
  headline: 'Computer Science Student | Founder of EventBridge | Aspiring Software Engineer',
  roleLabel: 'Pre-Final-Year CSE Student · Product Builder',
  description:
    "I'm a Computer Science and Engineering student at CMR Engineering College with an interest in software engineering, Android development and building practical technology products. I founded EventBridge, a student-focused platform that has reached 572 users and featured 15 events.",
  location: 'Hyderabad, Telangana, India',
  college: 'CMR Engineering College',
  degree: 'B.Tech in Computer Science & Engineering (CSE)',
  duration: '2024–2028',
  cgpa: '8.36/10',
  email: '248r1a05aq.karthik@gmail.com',
  github: 'https://github.com/karthikSuthari',
  githubHandle: 'karthikSuthari',
  linkedin: 'https://www.linkedin.com/in/karthik-suthari-251270379/',
  linkedinHandle: 'karthik-suthari-251270379',
  leetcode: 'https://leetcode.com/u/Suthari_Karthik/',
  leetcodeHandle: 'Suthari_Karthik',
  eventbridgeUrl: 'https://www.eventbridge.tech/',
  portrait: `${BASE}assets/karthik-portrait.jpg`,
};

export const heroStats = [
  { value: '572', label: 'EventBridge users', href: '#eventbridge' },
  { value: '15', label: 'Events featured', href: '#eventbridge' },
  { value: '250', label: 'LeetCode solved', href: 'https://leetcode.com/u/Suthari_Karthik/', external: true },
  { value: '10+', label: 'Hackathons joined', href: '#achievements' },
  { value: '8.36', label: 'B.Tech CGPA', href: '#education' },
  { value: '1st', label: 'Hackathon place', href: '#project-gigpoint' },
];

export const eventBridge = {
  name: 'EventBridge',
  websiteLabel: 'eventbridge.tech',
  liveUrl: 'https://www.eventbridge.tech/',
  role: 'Founder & Developer',
  duration: 'November 2025 – Present',
  tagline: 'Cross-college web and mobile platform for opportunity discovery, team formation, and student collaboration.',
  summary:
    'EventBridge brings together web and mobile applications so college students can discover opportunities, register for events, form complementary teams, and build verified student profiles in one place.',
  unifiedArchitectureNote:
    'EventBridge is developed as a single product comprising the web frontend (EVENTBRIDGE), backend services (eventbridge_backend), and mobile client (EB-APP). Source repositories are kept private.',
  metrics: [
    { value: '572', label: 'Users reached' },
    { value: '15', label: 'Events featured' },
    { value: 'Web + Mobile', label: 'Unified platform' },
  ],
  overviewCards: [
    {
      title: 'Problem',
      heading: 'Fragmented campus opportunities',
      body: 'Student hackathons, workshops, and tech events are scattered across separate college circulars and chat groups, making it hard to discover events or find teammates with matching skills across campuses.',
    },
    {
      title: 'Solution',
      heading: 'One cross-college platform',
      body: 'Built EventBridge as a unified web and mobile platform supporting event discovery, registration, resume-based teammate matching, AI skill-gap guidance, and QR-verifiable student profiles.',
    },
    {
      title: 'Impact',
      heading: 'Real student adoption',
      body: 'Since launching in November 2025, EventBridge has reached 572 student users and featured 15 events across campus communities.',
    },
    {
      title: 'My Contribution',
      heading: 'End-to-end founder & builder',
      body: 'Defined the product scope, user flows, and data model; coordinated implementation of the web app, mobile client, backend APIs, PostgreSQL job queues, payment webhook handling, and security policies (with AI-assisted development).',
    },
  ],
  stack: [
    'Web App (EVENTBRIDGE)',
    'Backend APIs (eventbridge_backend)',
    'Mobile App (EB-APP)',
    'FastAPI',
    'Supabase & PostgreSQL',
    'pgvector',
    'Gemini Embeddings',
    'Razorpay Webhooks',
  ],
  architectureLayers: [
    {
      layer: 'Clients',
      title: 'Web & Mobile Apps',
      details: 'Unified product spanning the web app (EVENTBRIDGE) and mobile app (EB-APP) for event discovery, registration, teammate matching, and QR-verifiable profiles.',
    },
    {
      layer: 'AI & Matching',
      title: 'FastAPI + Embeddings',
      details: 'Parses uploaded resumes, generates Gemini embeddings, and runs pgvector similarity search for skills-based teammate matching and career guidance.',
    },
    {
      layer: 'Async Jobs',
      title: 'PostgreSQL AI Job Queues',
      details: 'Queues long-running skill-gap audits and personalized 12-week career roadmap jobs in PostgreSQL with retry handling and credit refund mechanisms.',
    },
    {
      layer: 'Data & Security',
      title: 'Supabase RLS & Razorpay',
      details: 'Enforces row-level security (RLS) policies on Supabase tables, subscription quotas, and Razorpay webhook signature verification for payments.',
    },
  ],
  aiHighlights: [
    {
      title: 'Skills-based teammate matching',
      description:
        'Resumes are parsed into structured skill context, embedded with Gemini embeddings, and stored with pgvector in PostgreSQL so similarity search surfaces compatible teammates.',
    },
    {
      title: 'Skill-gap analysis & 12-week roadmaps',
      description:
        'Generates AI-powered skill-gap audits and personalized 12-week career roadmaps tailored to a student’s profile and target direction.',
    },
    {
      title: 'Reliable PostgreSQL-backed job queue',
      description:
        'Heavy AI requests execute through a PostgreSQL-backed queue rather than blocking user requests, with retry handling and automatic credit refunds when jobs fail.',
    },
  ],
  securityHighlights: [
    {
      title: 'Razorpay webhook verification',
      description: 'Validates Razorpay webhook events before applying subscription updates or recording paid actions.',
    },
    {
      title: 'Subscription quotas',
      description: 'Tracks usage limits and credit consumption for AI-backed operations to keep usage predictable.',
    },
    {
      title: 'Supabase row-level security',
      description: 'Applies row-level security policies at the database layer to scope student data access by authenticated user.',
    },
    {
      title: 'QR-verifiable student profiles',
      description: 'Supports QR-verifiable student profiles for identity verification at campus events.',
    },
  ],
  featureStatus: {
    disclaimer:
      'EventBridge source repositories (EVENTBRIDGE, eventbridge_backend, EB-APP) are private. Status below reflects the live platform and current project records.',
    implemented: [
      'Cross-college web and mobile platform components',
      'Event discovery and student registration (572 users, 15 events)',
      'Resume parsing with Gemini embeddings and pgvector similarity search',
      'Skills-based teammate matching via FastAPI',
      'PostgreSQL-backed AI job queues with retry and credit refund mechanisms',
      'AI-powered skill-gap audits and personalized 12-week career roadmaps',
      'Razorpay webhook verification and subscription quotas',
      'Supabase row-level security (RLS) policies',
      'QR-verifiable student profiles',
    ],
    inProgress: [
      'Student collaboration features and expanded team workflows',
      'Inter-college ride-sharing coordination',
    ],
    planned: [
      'Deeper cross-campus organizer tooling and analytics',
      'Broader mobile feature parity across web and EB-APP',
    ],
  },
};

export const selectedProjects = [
  {
    id: 'oppflux',
    name: 'OppFlux',
    subtitle: 'AI Opportunity Discovery',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    statusBadge: { label: 'Live System', tone: 'emerald' },
    liveUrl: 'https://www.eventbridge.tech/oppflux',
    githubUrl: null,
    summary:
      'An automated opportunity discovery pipeline that gathers student tech opportunities across 12+ sources, extracts structured metadata with LLMs, deduplicates listings, and routes entries through human approval before publishing.',
    features: [
      'Monitors 12+ sources using RSS feeds and Puppeteer',
      'Extracts structured event details using Gemini and Groq',
      'Applies three-layer duplicate detection to filter repeat listings',
      'Uses Discord-based human approval before publication',
      'Integrates with Google Sheets for tracking and sync',
      'Deployed on Oracle Cloud Infrastructure with PM2 process management',
    ],
    pipeline: ['12+ Sources (RSS / Puppeteer)', '3-Layer Deduplication', 'Gemini & Groq Extraction', 'Discord Approval', 'Google Sheets & Live Feed'],
    stack: ['TypeScript', 'Node.js', 'Puppeteer', 'Gemini', 'Groq', 'Oracle Cloud'],
    note: 'Source repository is private; public interface is accessible via the live link.',
  },
  {
    id: 'gigpoint',
    name: 'GiGPoint',
    subtitle: 'B2B and Retail Commerce PWA',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & Web',
    statusBadge: { label: '1st Place — Hackathon', tone: 'emerald' },
    achievementHighlight: 'Won first place at a hackathon',
    liveUrl: null,
    githubUrl: 'https://github.com/karthikSuthari/GiGPoint',
    summary:
      'A B2B and retail commerce progressive web application built with Next.js, TypeScript, and Supabase. Won first place at a hackathon.',
    features: [
      '35-SKU product catalog with product comparison',
      'Persistent shopping carts and retail checkout flow',
      'Bulk requests for quotations (RFQs)',
      'Role-based portals for different buyer and operator workflows',
      'Dealer discovery and order routing',
      'Delivery tracking workflow',
    ],
    pipeline: null,
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    note: null,
  },
  {
    id: 'insureiq',
    name: 'InsureIQ',
    subtitle: 'Insurance Policy RAG Assistant',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    statusBadge: { label: 'Open Source', tone: 'zinc' },
    liveUrl: null,
    githubUrl: 'https://github.com/karthikSuthari/Health-Insurance-Policy-Simplifier',
    summary:
      'A retrieval-augmented generation (RAG) assistant that answers health insurance coverage questions from policy PDFs and returns grounded page-level and section-level citations through a Streamlit interface.',
    features: [
      'Ingests insurance policy PDFs and chunks text (~800 tokens with overlap)',
      'Generates sentence embeddings (all-MiniLM-L6-v2) stored in ChromaDB',
      'Multi-query retrieval backed by Ollama language model integration',
      'Returns coverage answers with page-level and section-level citations',
      'FastAPI backend service paired with a Streamlit interface',
    ],
    pipeline: ['Policy PDF Ingestion', 'Chunking (~800 tokens)', 'ChromaDB Embeddings', 'Multi-Query Retrieval (Ollama)', 'Cited Answer (Streamlit)'],
    stack: ['Python', 'FastAPI', 'ChromaDB', 'Ollama', 'Streamlit'],
    note: null,
  },
  {
    id: 'hexnil',
    name: 'HexNil',
    subtitle: 'Android Device Diagnostics',
    category: 'android',
    categoryLabel: 'Android',
    statusBadge: { label: 'In Progress', tone: 'amber' },
    liveUrl: null,
    githubUrl: 'https://github.com/karthikSuthari/HexNil',
    summary:
      'An Android diagnostics application currently under active development using Kotlin and Jetpack Compose to surface core device metrics.',
    features: [
      'Device temperature monitoring',
      'Storage usage information',
      'Running task information',
      'Battery usage information',
    ],
    pipeline: null,
    stack: ['Kotlin', 'Jetpack Compose'],
    note: 'Development is ongoing. Additional analysis and comparison capabilities are not yet implemented.',
  },
];

export const coreSkills = [
  {
    group: 'Programming Languages',
    items: ['Python', 'Java', 'JavaScript', 'Kotlin', 'SQL', 'C'],
  },
  {
    group: 'Web Technologies',
    items: ['HTML', 'CSS'],
  },
  {
    group: 'Android Development',
    items: ['Jetpack Compose'],
  },
];

export const projectTechnologies = [
  {
    group: 'Frameworks & Interfaces',
    items: ['React', 'Next.js', 'TypeScript', 'Node.js', 'FastAPI', 'Streamlit'],
  },
  {
    group: 'Databases & Vector Stores',
    items: ['Supabase', 'PostgreSQL', 'pgvector', 'ChromaDB'],
  },
  {
    group: 'AI & Automation',
    items: ['Gemini API', 'Groq', 'Ollama', 'Sentence Embeddings', 'Puppeteer', 'Discord API'],
  },
  {
    group: 'Infrastructure & Integrations',
    items: ['Oracle Cloud', 'PM2', 'Razorpay Webhooks', 'Google Sheets API', 'Git & GitHub'],
  },
];

export const achievements = [
  {
    id: 'gigpoint-win',
    title: 'First place at a hackathon — GiGPoint',
    detail: 'Built a B2B and retail commerce PWA with Next.js, TypeScript, and Supabase.',
    category: 'Hackathon Win',
    href: '#project-gigpoint',
    highlight: true,
  },
  {
    id: 'leetcode-250',
    title: '250 LeetCode problems solved',
    detail: 'Consistent practice across data structures, algorithms, and problem-solving patterns.',
    category: 'DSA',
    href: 'https://leetcode.com/u/Suthari_Karthik/',
    external: true,
    highlight: false,
  },
  {
    id: 'hackathons-10',
    title: 'Participated in 10+ hackathons',
    detail: 'Built and presented functional software prototypes across collaborative sprint events.',
    category: 'Participation',
    href: null,
    highlight: false,
  },
  {
    id: 'yukti-nir',
    title: 'YUKTI National Innovation Repository submissions',
    detail: 'Submitted innovation prototypes to the Ministry of Education’s YUKTI National Innovation Repository.',
    category: 'Innovation',
    href: null,
    highlight: false,
  },
  {
    id: 'artisanshub',
    title: 'Built ArtisansHub for Google Cloud Gen AI Exchange Hackathon',
    detail: 'Developed a hackathon project submission for the Google Cloud Gen AI Exchange Hackathon.',
    category: 'Hackathon Build',
    href: null,
    highlight: false,
  },
];

export const communityPhotos = [
  {
    id: 'google-build-with-gemini',
    image: `${BASE}assets/google-build-with-gemini.jpg`,
    alt: 'Karthik Suthari standing beside the Google Cloud Build with Gemini sign in Hyderabad',
    objectPosition: 'center 68%',
    title: 'Google Cloud Build with Gemini',
    location: 'Hyderabad, India',
    category: 'Developer Event',
    description: 'Attended Google Cloud’s Build with Gemini developer event in Hyderabad.',
  },
  {
    id: 'workday-developer-meetup',
    image: `${BASE}assets/workday-meetup-deloitte.jpg`,
    alt: 'Group photo of attendees at the Workday Developers Meetup held at Deloitte University, Hyderabad',
    title: 'Workday Developers Meetup',
    location: 'Deloitte University, Hyderabad',
    category: 'Developer Meetup',
    description: 'Attended the Workday Developers Meetup at Deloitte University, Hyderabad.',
  },
  {
    id: 'iqoo-quester-pass',
    image: `${BASE}assets/iqoo-quester-badge.jpg`,
    alt: 'iQOO Connect Official Community Quester Exclusive Access badge held by Karthik Suthari',
    title: 'iQOO Connect Quester Pass',
    location: 'Hyderabad, India',
    category: 'Community Event',
    description: 'Exclusive access Quester badge from the iQOO Connect community event in Hyderabad.',
  },
];

export const leadershipRoles = [
  {
    role: 'Campus Lead',
    organization: 'Cloud Junction',
    period: 'December 2026 – Present',
    current: true,
  },
  {
    role: 'Campus Ambassador',
    organization: 'IIT Roorkee E-Summit ’27',
    period: 'December 2026 – Present',
    current: true,
  },
  {
    role: 'Campus Mantri',
    organization: 'GeeksforGeeks',
    period: 'June 2026 – December 2026',
    current: false,
  },
];

export const education = [
  {
    institution: 'CMR Engineering College',
    program: 'B.Tech in Computer Science & Engineering (CSE)',
    period: '2024–2028',
    scoreLabel: 'CGPA',
    scoreValue: '8.36/10',
    location: 'Hyderabad, Telangana, India',
  },
  {
    institution: 'Alphores Junior College',
    program: 'Intermediate',
    period: '2022–2024',
    scoreLabel: 'Percentage',
    scoreValue: '97.4%',
    location: 'Telangana, India',
  },
];
