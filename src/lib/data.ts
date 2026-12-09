export const profile = {
  name: "Fatimah K. Hassan",
  role: "Software Engineer · AI Trainer & Evaluator",
  location: "New York, NY",
  email: "fattyhassan14@gmail.com",
  githubLabel: "Fatimah1403",
  github: "https://github.com/Fatimah1403",
  linkedinLabel: "fatimah-hassan-dev",
  linkedin: "https://www.linkedin.com/in/fatimah-hassan-dev",
  availability: "Open to AI training, evaluation, and software engineering roles",
};

export const stats = [
  { value: "15+", label: "full-stack web applications built with React, TypeScript, and Node.js" },
  { value: "95%", label: "diagram-generation accuracy from AI-assisted code-to-RUML reverse engineering" },
  { value: "99.9%", label: "uptime on REST APIs handling 50,000+ daily requests" },
];

export const marqueeItems = [
  "LLM evaluation",
  "Prompt writing",
  "Text classification",
  "Image labelling",
  "Transcription",
  "Data QA",
  "RAG",
  "Claude",
  "ChatGPT",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "GitHub Actions",
  "Azure",
  "OAuth 2.0",
  "RUML",
];

export type SkillGroup = {
  title: string;
  area: "AI" | "Engineering" | "Practice";
  blurb: string;
  items: string[];
  applied?: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "AI evaluation",
    area: "AI",
    blurb:
      "Rating LLM responses for relevance, factual accuracy, clarity, completeness, and instruction-following, then writing feedback a model team can act on.",
    items: ["LLM response rating", "Factuality & relevance review", "Instruction-following assessment", "Error identification", "Structured feedback"],
    applied: ["Independent AI work"],
  },
  {
    title: "Data annotation",
    area: "AI",
    blurb:
      "Labelling text, images, and audio against task guidelines, and validating datasets for omissions and inconsistencies.",
    items: ["Text classification", "Image labelling", "Object identification", "Transcription", "Audio annotation", "Data validation & QA"],
    applied: ["Independent AI work"],
  },
  {
    title: "Prompting & LLMs",
    area: "AI",
    blurb:
      "Writing and refining prompts to probe model behaviour, comparing responses, and wiring LLMs into real products through RAG.",
    items: ["Prompt writing & evaluation", "Instruction refinement", "Response comparison", "RAG", "OpenAI / Claude APIs"],
    applied: ["Bariatric-Path", "RUML"],
  },
  {
    title: "Machine learning",
    area: "AI",
    blurb:
      "Classical ML foundations from graduate coursework in Machine Learning & Neural Networks.",
    items: ["scikit-learn", "Regression", "SVM", "Decision trees", "Naive Bayes"],
  },
  {
    title: "Frontend",
    area: "Engineering",
    blurb:
      "React and TypeScript interfaces, from real-time dashboards to role-specific portals.",
    items: ["React", "TypeScript", "TailwindCSS", "Angular", "Vue.js", "Material UI", "Figma"],
    applied: ["Bariatric-Path", "Wallet Wizard", "FindAMentor"],
  },
  {
    title: "Backend & APIs",
    area: "Engineering",
    blurb:
      "REST APIs with OAuth 2.0, JWT, and role-based access control, built to hold up under 50,000+ daily requests.",
    items: ["Node.js", "Express", "RESTful APIs", "OAuth 2.0", "JWT", "Django", ".NET / C#"],
    applied: ["Inventory System", "Bariatric-Path", "FindAMentor"],
  },
  {
    title: "Data & databases",
    area: "Engineering",
    blurb:
      "Normalized relational schemas with triggers, stored procedures, and audit history, plus document and cache stores where they fit.",
    items: ["PostgreSQL", "MongoDB", "Supabase", "Redis", "SQLite", "SQL Server", "Python automation"],
    applied: ["Recruitment DB", "Wallet Wizard", "Inventory System"],
  },
  {
    title: "DevOps & security",
    area: "Practice",
    blurb:
      "CI/CD pipelines with security scanning built in, containerized releases, and cloud deployment.",
    items: ["GitHub Actions", "CodeQL · Trivy · npm audit", "Docker", "Azure", "DigitalOcean", "OWASP · OWASP ZAP", "SonarQube"],
    applied: ["Inventory System", "Bariatric-Path"],
  },
  {
    title: "Methods & research",
    area: "Practice",
    blurb:
      "Design patterns, modelling, and documentation, plus research on making large codebases legible.",
    items: ["Design patterns", "UML & RUML", "Agile / Scrum", "Jira", "SDLC", "HIPAA compliance", "Technical documentation"],
    applied: ["RUML", "Smart Home"],
  },
];

export const focus = [
  {
    title: "AI response evaluation",
    blurb:
      "Reviewing LLM outputs for unsupported claims, reasoning gaps, and inconsistencies, then rating them against clear criteria.",
  },
  {
    title: "Data annotation & QA",
    blurb:
      "Text, image, and audio labelling that follows the guidelines exactly, with a second pass for omissions and labelling inconsistencies.",
  },
  {
    title: "Prompt design",
    blurb:
      "Prompts written to test model behaviour, tighten instructions, and compare responses side by side.",
  },
  {
    title: "Full-stack engineering",
    blurb:
      "React, TypeScript, and Node.js applications with secure REST APIs, shipped in Agile sprints.",
  },
  {
    title: "Research & modelling",
    blurb:
      "Co-author of an ICSE 2027 submission on RUML, combining AI-assisted reverse engineering with UML modelling.",
  },
];

export const bio = `Software is half of what I do. The other half is AI work: evaluating what models say, labelling the data they learn from, and writing the prompts that test them. Building software taught me how easily small errors hide, and evaluation work is the same instinct pointed at a model. Is the answer relevant, accurate, and clear, and did it actually follow the instructions?

My path started with a B.Tech in Geophysics, moved through data management, where I automated processing for 50,000+ entries and raised accuracy from 75% to 98%, and led into software. Since 2021 I've built full-stack applications on contract, and at Boston University I'm a research assistant and an M.S. Software Development candidate, co-authoring research on AI-assisted reverse engineering with RUML.`;

export const experience = [
  {
    company: "Independent / Project-Based",
    role: "AI Trainer · Data Annotator · AI Evaluator",
    period: "Ongoing",
    summary:
      "AI training and evaluation work across response rating, prompt assessment, and text, image, and audio annotation.",
    points: [
      "Evaluated AI-generated responses for relevance, factual accuracy, clarity, completeness, and adherence to user instructions.",
      "Reviewed and rated LLM outputs, identifying unsupported claims, reasoning gaps, inconsistencies, and response-quality issues.",
      "Created and assessed prompts to test model behaviour, improve instruction clarity, and evaluate response quality.",
      "Annotated and classified text data, labelled images, and identified objects in visual data for structured datasets.",
      "Completed transcription and audio-annotation tasks, checking written outputs against source audio.",
      "Validated annotated datasets, corrected AI-generated content, and gave actionable feedback on model outputs and annotation quality.",
    ],
  },
  {
    company: "Freelance / Contract · New York, NY",
    role: "Full-Stack Software Developer",
    period: "May 2021 — Present",
    summary:
      "Full-stack web applications for clients, built in Agile sprints with React, TypeScript, and Node.js.",
    points: [
      "Built 15+ full-stack web applications in Agile sprints, reducing development time by 40%.",
      "Designed REST APIs handling 50,000+ daily requests with 99.9% uptime; implemented OAuth 2.0, JWT, and RBAC.",
      "Configured GitHub Actions CI/CD with CodeQL, Trivy, and npm audit, cutting deployment from 2 hours to 15 minutes.",
    ],
  },
  {
    company: "Boston University · Boston, MA",
    role: "Research Assistant — Software Engineering",
    period: "Sep 2024 — May 2026",
    summary:
      "Research on visualizing large codebases, integrating AI-assisted reverse engineering with UML modelling.",
    points: [
      "Co-authored the research paper \"Software Design at Scale with RUML,\" submitted to ICSE 2027.",
      "Developed RUML notation to visualize applications with 1,000+ classes in a unified spreadsheet format.",
      "Ran time trials with 30 participants comparing RUML and classical UML; reported a statistically significant improvement (p=0.0001) in maintenance task completion time.",
      "Implemented AI-assisted code-to-RUML reverse engineering using GPT-5 and Claude Opus 4, achieving 95% diagram-generation accuracy.",
    ],
  },
  {
    company: "TechData Solutions · Remote",
    role: "Data Management Specialist",
    period: "Jul 2018 — Jun 2020",
    summary:
      "Data processing and quality work, automated with Python.",
    points: [
      "Automated data processing for 50,000+ entries via Python scripts, improving accuracy from 75% to 98% and cutting processing time by 60%.",
    ],
  },
];

export const education = [
  {
    school: "Boston University, Boston, MA",
    credential: "M.S. Software Development",
    year: "Expected Dec 2026",
    note: "Machine Learning & Neural Networks, Software Design, Database Systems, Web Application Development, Information Security",
  },
  {
    school: "Ladoke Akintola University, Oyo",
    credential: "B.Tech. Geophysics",
    year: "2015",
  },
];

export const certifications = [
  { name: "Android Development", issuer: "CodePath", year: "2025" },
  { name: "React Bootcamp", issuer: "Per Scholas", year: "2024" },
  { name: "AZ-900 · AZ-104 · AI-900", issuer: "Microsoft Azure", year: "2023" },
];

export type DiagramKind =
  | "health"
  | "ruml"
  | "inventory"
  | "finance"
  | "iot"
  | "mentor"
  | "database";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  date: string;
  problem: string;
  approach: string[];
  stack: string[];
  /** Public URL of the running product, when there is one. */
  url?: string;
  diagram: DiagramKind;
};

export const projects: Project[] = [
  {
    slug: "bariatric-path",
    name: "Bariatric-Path",
    tagline: "AI-powered healthcare platform for bariatric patient intake, referrals, and care coordination",
    date: "Jun 2026",
    problem:
      "Bariatric care involves patients, coordinators, and directors who each need different information at different steps, from intake through referral to ongoing care. The platform had to give each role useful AI assistance while keeping patient data under HIPAA-compliant security.",
    approach: [
      "Built the platform for patient intake, referrals, and care coordination with HIPAA-compliant security.",
      "Architected a RAG/LLM service using the OpenAI and Claude APIs to give role-specific assistance to patients, coordinators, and directors.",
      "Led the RBAC/JWT security implementation, CI/CD, and DigitalOcean deployment.",
      "Prepared the project planning, design, and test documents.",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "RAG", "OpenAI API", "Claude API", "DigitalOcean"],
    diagram: "health",
  },
  {
    slug: "ruml",
    name: "RUML",
    tagline: "Research: AI-assisted reverse engineering of large codebases into a unified spreadsheet notation",
    date: "2024 — 2026",
    problem:
      "Classical UML struggles once an application grows past a few hundred classes, and drawing the diagrams by hand doesn't scale. The research asked whether a new notation, generated from code with AI, could make maintenance work on very large systems faster.",
    approach: [
      "Developed RUML notation to visualize applications with 1,000+ classes in a unified spreadsheet format.",
      "Implemented AI-assisted code-to-RUML reverse engineering using GPT-5 and Claude Opus 4, achieving 95% diagram-generation accuracy.",
      "Ran time trials with 30 participants comparing RUML and classical UML; maintenance tasks were completed significantly faster (p=0.0001).",
      "Co-authored \"Software Design at Scale with RUML,\" submitted to ICSE 2027.",
    ],
    stack: ["GPT-5", "Claude Opus 4", "Reverse engineering", "UML", "User study"],
    diagram: "ruml",
  },
  {
    slug: "secure-inventory",
    name: "Secure Inventory",
    tagline: "Inventory management system handling 50,000+ daily API requests with security built into the pipeline",
    date: "Apr 2025",
    problem:
      "An inventory API under heavy daily traffic has to stay fast and stay locked down: every request authenticated and authorized, abusive clients throttled, and vulnerable code caught before it ships.",
    approach: [
      "Engineered the system to handle 50,000+ daily API requests with JWT, RBAC, rate limiting, and Redis caching.",
      "Implemented CI/CD security scanning with CodeQL, Trivy, and npm audit.",
      "Containerized the application with Docker.",
    ],
    stack: ["React", "Node.js", "MongoDB", "Redis", "Docker", "JWT · RBAC", "CodeQL · Trivy"],
    diagram: "inventory",
  },
  {
    slug: "wallet-wizard",
    name: "Wallet Wizard",
    tagline: "Personal finance tracker with real-time dashboards",
    date: "Jan 2026",
    problem:
      "Personal finance data only helps when it is current and trustworthy: dashboards that update as transactions change, and records that can be removed without silently breaking history.",
    approach: [
      "Developed the finance app with real-time dashboards backed by CRUD APIs.",
      "Implemented soft delete so removed records stay recoverable and history stays consistent.",
      "Designed a normalized PostgreSQL schema on Supabase.",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "Supabase", "TailwindCSS"],
    diagram: "finance",
  },
  {
    slug: "smart-home",
    name: "Smart Home Simulation",
    tagline: "IoT simulation built around six classic design patterns",
    date: "May 2025",
    problem:
      "A smart home has many kinds of device, each with its own states and commands, all reporting to one place. The simulation had to model that cleanly enough to extend without rewriting.",
    approach: [
      "Developed the IoT simulation implementing the Singleton, Observer, Factory, Command, State, and Strategy patterns.",
      "Built a JavaFX dashboard with real-time device monitoring.",
      "Persisted device data with SQLite and tested with JUnit.",
    ],
    stack: ["Java", "JavaFX", "SQLite", "JUnit", "Design patterns"],
    diagram: "iot",
  },
  {
    slug: "findamentor",
    name: "FindAMentor",
    tagline: "Mentorship-matching platform for aspiring developers",
    date: "Oct 2025",
    problem:
      "Aspiring developers often don't know where to find experienced professionals willing to guide them. The platform connects the two sides.",
    approach: [
      "Built the mentorship-matching platform connecting aspiring developers with experienced professionals.",
      "Paired a React frontend with a .NET/C# backend on SQL Server.",
    ],
    stack: ["React", ".NET / C#", "SQL Server"],
    diagram: "mentor",
  },
  {
    slug: "recruitment-db",
    name: "Recruitment Pipeline DB",
    tagline: "Secure 17-table relational database for a recruitment pipeline",
    date: "Dec 2025",
    problem:
      "Recruitment data moves through many stages and touches sensitive candidate information, so the database itself has to enforce integrity, keep an audit trail, and answer reporting questions directly.",
    approach: [
      "Designed a 17-table relational database normalized to BCNF.",
      "Added triggers, stored procedures, and audit history.",
      "Built indexes and reporting views for the questions the pipeline needs answered.",
    ],
    stack: ["PostgreSQL", "BCNF", "Triggers", "Stored procedures", "Reporting views"],
    diagram: "database",
  },
];

export const ongoing = {
  name: "AI training & evaluation",
  tagline: "Independent / project-based work",
  description:
    "Alongside engineering, I rate LLM responses, write and assess prompts, and annotate text, image, and audio data, checking every label against the guidelines and every transcript against the source.",
  stack: ["LLM rating", "Prompt evaluation", "Text classification", "Image labelling", "Transcription", "Data QA"],
};
